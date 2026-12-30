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

const rss = read("rss.xml");
assert.ok(rss.includes(`<title>${brand}</title>`), "Unexpected RSS title");
for (const file of pages) {
	const html = read(file);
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
		assert.ok(rss.includes(`<link>${canonical.href}</link>`), `Missing RSS entry for ${file}`);
	}
}
console.log(`Verified redirect, ${pages.length} pages and RSS.`);
