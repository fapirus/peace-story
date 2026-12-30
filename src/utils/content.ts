import type { LocaleCode } from "@/i18n/config";
import type { CollectionEntry } from "astro:content";

export const getSlugSegment = (entry: CollectionEntry<"blogs">) => {
	const [, ...rest] = entry.slug.split("/");
	return rest.length > 0 ? rest.join("/") : entry.slug;
};

// The frontmatter date is a calendar day, independent of the build machine's time zone.
export const formatPostDate = (date: Date, locale: LocaleCode) =>
	new Intl.DateTimeFormat(locale, {
		year: "numeric",
		month: "short",
		day: "numeric",
		timeZone: "UTC",
	}).format(date);
