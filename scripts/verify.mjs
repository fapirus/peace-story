import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const read = (file) => readFileSync(`dist/${file}`, "utf8");
const brand = JSON.parse(read("site.webmanifest")).name;
const files = readdirSync("dist", { recursive: true });
const pages = files.filter((file) => file.endsWith(".html") && file !== "index.html");

assert.match(read("index.html"), /http-equiv="refresh" content="0;url=\/ko\/"/);
for (const lang of ["ko", "en"]) {
	for (const path of ["index.html", "tags/index.html"]) {
		assert.ok(pages.includes(`${lang}/${path}`), `Missing ${lang}/${path}`);
	}
}

const locales = pages.filter((file) => /^[^/]+\/index\.html$/.test(file))
	.map((file) => file.split("/")[0]);

function verifyLanguages(file, html) {
	const [current, section, slug] = file.split("/");
	if (!locales.includes(current)) return;
	const links = [...html.matchAll(/<a href="([^"]+)" hreflang="([^"]+)"/g)];
	assert.deepEqual(links.map(([, , lang]) => lang).sort(), locales.filter((lang) => lang !== current).sort(), file);
	for (const [, href, lang] of links) {
		const path = decodeURI(href);
		assert.ok(existsSync(`dist${path}/index.html`), `${file} → ${href}`);
		if (section === "tags") {
			const sameTag = slug !== "index.html" && pages.includes(`${lang}/tags/${slug}/index.html`);
			assert.equal(path, sameTag ? `/${lang}/tags/${slug}` : `/${lang}/tags`, file);
		} else if (section === "blog" && path !== `/${lang}`) {
			assert.ok(path.startsWith(`/${lang}/blog/`), file);
			assert.ok(read(`${path.slice(1)}/index.html`).includes(`href="/${current}/blog/${slug}" hreflang="${current}"`), file);
		} else {
			assert.equal(path, `/${lang}`, file);
		}
	}
}

function verifyReadingTools(file, html) {
	assert.match(html, /<progress [^>]*id="reading-progress-bar"/, file);

	assert.ok(html.includes('href="#page-top"') && html.includes('id="page-top"'), file);
	assert.match(html, /<button [^>]*data-copy-article/, file);
	const toc = html.match(/<details [^>]*data-toc[^>]*>([\s\S]*?)<\/details>/)?.[1];
	const targets = [...(toc ?? "").matchAll(/href="#([^"]+)"/g)].map(([, id]) => id);
	const headings = [...html.matchAll(/<h[1-6] [^>]*id="([^"]+)"/g)].map(([, id]) => id);
	assert.deepEqual(targets, headings.length >= 2 ? headings : [], `Check section links in ${file}`);
}

function verifyLists(lang) {
	const home = read(`${lang}/index.html`);
	const groups = new Map();
	let previous = Infinity;
	for (const [row] of home.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)) {
		const story = row.match(/href="([^"]+\/blog\/[^"]+)"/)?.[1];
		const date = Date.parse(row.match(/<time datetime="([^"]+)"/)?.[1]);
		assert.ok(story && date <= previous, `Check story order in ${lang}`);
		previous = date;
		for (const [, tag] of row.matchAll(/href="([^"]+\/tags\/[^"]+)"/g)) {
			const posts = groups.get(tag) ?? [];
			assert.ok(!posts.includes(story), `Duplicate ${tag} on ${story}`);
			posts.push(story);
			groups.set(tag, posts);
		}
	}

	const index = read(`${lang}/tags/index.html`);
	for (const [tag, posts] of groups) {
		const item = index.split(`href="${tag}"`)[1]?.split("</a>")[0];
		const count = posts.length;
		const label = lang === "ko" ? `글 ${count}개` : `${count} ${count === 1 ? "post" : "posts"}`;
		assert.ok(item?.includes(label), `Check post count for ${tag}`);
		const detail = read(`${tag.slice(1)}/index.html`);
		const links = [...detail.matchAll(/<article\b[^>]*>[\s\S]*?href="([^"]+\/blog\/[^"]+)"/g)];
		assert.deepEqual(links.map(([, href]) => href), posts, tag);
	}
}

for (const lang of locales) verifyLists(lang);

function verifyAccessibility(file, html) {
	const lang = html.match(/<html lang="([^"]+)"/)?.[1];
	assert.ok(locales.includes(lang), `Missing or unknown language in ${file}`);
	if (file !== "404.html") assert.equal(lang, file.split("/")[0], file);

	const target = file.includes("/blog/") ? "article-body" : "main-content";
	assert.ok(html.includes(`href="#${target}"`), `Missing skip link in ${file}`);
	assert.match(html, new RegExp(`<[^>]+id="${target}"[^>]+tabindex="-1"`), file);
	assert.match(html, /<button [^>]*id="theme-toggle"[^>]*aria-pressed="false"[^>]*aria-label="[^"]+"/, file);
	assert.ok(html.includes(`aria-label="${lang.toUpperCase()} · `), `Language switcher label in ${file}`);
	for (const [image] of html.matchAll(/<img\b[^>]*>/g)) {
		assert.match(image, /\salt(?:=|\s|>)/, `Missing image alt in ${file}`);
	}
}

const rss = read("rss.xml");
assert.ok(rss.includes(`<title>${brand}</title>`), "Unexpected RSS title");
for (const file of pages) {
	const html = read(file);
	verifyLanguages(file, html);
	verifyAccessibility(file, html);
	const title = html.match(/<title>(.*?)<\/title>/)?.[1];
	assert.ok(title?.endsWith(brand), `Unexpected title in ${file}`);
	assert.ok(html.includes(`title="${brand} RSS"`), `Missing RSS link in ${file}`);

	const images = [...html.matchAll(/<meta property="og:image" content="([^"]+)"/g)];
	assert.equal(images.length, 1, `Expected one sharing image in ${file}`);
	const image = new URL(images[0][1]);
	const canonical = new URL(html.match(/<link rel="canonical" href="([^"]+)"/)[1]);
	if (image.origin === canonical.origin) {
		assert.ok(existsSync(`dist${decodeURI(image.pathname)}`), `Missing image in ${file}`);
	}

	for (const [, href] of html.matchAll(/\s(?:data-)?href="(\/(?:ko|en)(?:\/[^"?#]*)?)"/g)) {
		const path = href.replace(/\/$/, "");
		assert.ok(existsSync(`dist${decodeURI(path)}/index.html`), `${file} → ${href}`);
	}
	if (file.includes("/blog/")) {
		verifyReadingTools(file, html);
		assert.ok(rss.includes(`<link>${canonical.href}</link>`), `Missing RSS entry for ${file}`);
	}
}
console.log(`Verified redirect, ${pages.length} pages, language links, tag lists, article navigation, accessibility markup and RSS.`);
