import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { withBase } from '../utils/paths';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Configure Astro site before generating the RSS feed.');
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  return rss({
    title: 'Medya Ghazizadeh',
    description: 'Writing on Kubernetes, minikube, AI infrastructure, and the cloud-native community.',
    site: new URL(withBase('/'), site).href,
    trailingSlash: true,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: withBase(`/blog/${post.id}/`),
    })),
    customData: '<language>en</language>',
  });
};
