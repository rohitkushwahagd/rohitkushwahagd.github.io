import { getCollection } from "astro:content";
export const posts = await getCollection("blog", ({ data }) => !data.draft);
