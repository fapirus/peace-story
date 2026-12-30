import { defineCollection, z } from "astro:content";
import { SUPPORTED_LOCALES, type LocaleCode } from "@/i18n/config";
import { normalizeTags } from "@/utils/tags";

const localeCodes = SUPPORTED_LOCALES.map((locale) => locale.code) as [
	LocaleCode,
	...LocaleCode[],
];

const postsCollection = defineCollection({
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			coverImage: z.union([image(), z.string().url()]).optional(),
			tags: z.array(z.string()).default([]).transform(normalizeTags),
			author: z.string(),
			avatar: image(),
			excerpt: z.string().trim().optional(),
			locale: z.enum(localeCodes),
			translationKey: z.string(),
			publishedDate: z.date(),
		}),
});

export const collections = {
	blogs: postsCollection,
};
