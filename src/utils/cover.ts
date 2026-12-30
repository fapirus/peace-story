import type { CollectionEntry } from "astro:content";
import defaultGradient from "@/content/blogs/images/default-background.webp";

export function resolveCover(post: CollectionEntry<"blogs">["data"]) {
	return post.coverImage ?? defaultGradient;
}
