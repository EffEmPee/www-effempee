import { getCollection, type CollectionEntry } from 'astro:content';
import { slugify } from './slugify';

export type Post = CollectionEntry<'posts'>;
export type PostType = Post['data']['type'];
export type Lang = 'pt-br' | 'en';

export const POST_TYPES = {
  post: { label: 'Post', plural: 'Posts' },
  note: { label: 'Nota', plural: 'Notas' },
  reading: { label: 'Leitura', plural: 'Leituras' },
  link: { label: 'Link', plural: 'Links' },
  personal: { label: 'Pessoal', plural: 'Textos pessoais' },
} satisfies Record<PostType, { label: string; plural: string }>;

const TIME_ZONE = 'America/Sao_Paulo';

/** Hoje como 'YYYY-MM-DD' no fuso de São Paulo. */
const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date());

/** 'pt-br/ola-mundo' → 'pt-br' */
export const postLang = (post: Post) => post.id.split('/')[0] as Lang;

/** 'pt-br/ola-mundo' → 'ola-mundo' */
export const postSlug = (post: Post) => post.id.split('/').slice(1).join('/');

export const postHref = (post: Post) => `/blog/${postSlug(post)}`;

export function postTags(post: Post) {
  const tags = new Map<string, string>();
  for (const tag of post.data.tags) {
    const slug = slugify(tag);
    if (slug && !tags.has(slug)) tags.set(slug, tag.trim());
  }
  return tags;
}

export function groupPostsByTag(posts: Post[]) {
  const groups = new Map<string, { label: string; posts: Post[] }>();
  for (const post of posts) {
    for (const [slug, label] of postTags(post)) {
      const group = groups.get(slug);
      if (group) {
        group.posts.push(post);
      } else {
        groups.set(slug, { label, posts: [post] });
      }
    }
  }
  return groups;
}

/** A única regra de publicação do site. */
export const isPublished = (post: Post) =>
  !post.data.draft && post.data.date.toISOString().slice(0, 10) <= today();

/** Posts publicados de um idioma, do mais novo para o mais antigo. */
export async function getPublishedPosts(lang: Lang = 'pt-br'): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    (post) => postLang(post) === lang && isPublished(post),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Anterior/próximo calculados só entre posts publicados. */
export function getAdjacent(posts: Post[], current: Post) {
  const i = posts.findIndex((post) => post.id === current.id);
  return { newer: posts[i - 1], older: i === -1 ? undefined : posts[i + 1] };
}
