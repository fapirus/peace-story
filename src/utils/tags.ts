export const slugifyTag = (tag: string) => {
	const value = tag.trim().normalize("NFKC").toLowerCase();
	const slug = value
		.replace(/[^\p{Letter}\p{Number}]+/gu, "-")
		.replace(/^-+|-+$/g, "");

	if (!value) throw new Error("태그 이름이 비어 있습니다.");
	// Astro uses route parameters as directory names. Keep Unicode intact.
	return slug || "tag-" + Array.from(value, (char) => char.codePointAt(0)?.toString(16)).join("-");
};
