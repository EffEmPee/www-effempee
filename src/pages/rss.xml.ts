import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getPublishedPosts, postHref, postTags } from "../lib/posts";
import { SITE } from "../lib/site";

export const GET: APIRoute = async ({ site }) => {
  if (!site)
    throw new Error("Configure a URL canônica do site para gerar o RSS.");

  const posts = await getPublishedPosts();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site,
    customData: "<language>pt-br</language>",
    items: posts.map((post) => ({
      title: post.data.title,
      link: postHref(post),
      pubDate: post.data.date,
      description: post.data.summary?.trim() || undefined,
      categories: [...postTags(post).values()],
    })),
  });
};
