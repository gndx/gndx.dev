export type Post = {
  url: string;
  locale: string;
  title: string;
  description: string;
  keywords: string;
  body: string;
};

export const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

const indexPost = (post: Post) => ({
  ...post,
  titleText: normalize(post.title),
  summaryText: normalize(`${post.title} ${post.description} ${post.keywords}`),
  fullText: normalize(`${post.title} ${post.description} ${post.keywords} ${post.body}`)
});

export function buildSearchIndex(posts: Post[], locale: string) {
  return posts.filter(post => post.locale === locale).map(indexPost);
}
