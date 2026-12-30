import type { CollectionEntry } from "astro:content";
import type { LocaleCode } from "@/i18n/config";

type Post = CollectionEntry<"blogs">;

export const slugifyTag = (tag: string) => {
	const value = tag.trim().normalize("NFKC").toLowerCase();
	if (!value) throw new Error("태그 이름이 비어 있습니다.");

	// Keep C, C++ and C# separate without putting a fragment in the URL.
	const slug = value
		.replace(/\+/g, "-plus")
		.replace(/#/g, "-sharp")
		.replace(/[^\p{Letter}\p{Number}]+/gu, "-")
		.replace(/^-+|-+$/g, "");

	return slug || "tag-" + Array.from(value, (char) => char.codePointAt(0)?.toString(16)).join("-");
};

export function normalizeTags(tags: string[]) {
	const labels = new Map<string, string>();
	for (const tag of tags) {
		const label = tag.trim();
		if (!label) continue;
		const slug = slugifyTag(label);
		if (!labels.has(slug)) labels.set(slug, label);
	}
	return [...labels.values()];
}

export function groupByTag(posts: Post[]) {
	const groups = new Map<string, {
		label: string;
		slug: string;
		locale: LocaleCode;
		posts: Post[];
	}>();
	for (const post of posts) {
		const { locale, tags } = post.data;
		for (const label of tags) {
			const slug = slugifyTag(label);
			const key = `${locale}:${slug}`;
			const group = groups.get(key);
			if (group) group.posts.push(post);
			else groups.set(key, { label, slug, locale, posts: [post] });
		}
	}
	return groups;
}

export const postCount = (count: number, locale: LocaleCode) =>
	locale === "ko" ? `글 ${count}개` : `${count} ${count === 1 ? "post" : "posts"}`;
