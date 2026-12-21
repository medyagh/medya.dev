import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { conferences } from '../data/talks';
import { topRepos } from '../data/projects';
import { withBase } from '../utils/paths';

// A plain-text summary of the site for AI assistants (https://llmstxt.org/).
// It is built from the same data as the pages, so it stays in sync with them.
// Keep claims here limited to what the pages already say.
export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Configure Astro site before generating llms.txt.');
  const url = (path: string) => new URL(withBase(path), site).href;

  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const youtubeUrl = (link: string) => {
    const id = link.match(/(?:youtu\.be\/|[?&]v=|\/embed\/)([\w-]{11})/)?.[1];
    return id ? `https://www.youtube.com/watch?v=${id}` : link;
  };
  const recordedTalks = conferences.flatMap((talk) => (talk.Youtube ? [{ ...talk, Youtube: talk.Youtube }] : [])).slice(0, 6);
  const projects = topRepos.slice(0, 8);

  const lines = [
    '# Medya Ghazizadeh',
    '',
    '> Kubernetes technical lead, minikube maintainer, and open-source contributor. Personal site with projects, talks, awards, and writing.',
    '',
    'Medya Ghazizadeh (GitHub: medyagh) is a technical lead and manager focused on Kubernetes, AI infrastructure, and open-source leadership, and a long-time leader of minikube, the Kubernetes local-cluster tool.',
    '',
    '## Pages',
    '',
    `- [About and contact](${url('/about/')}): email, LinkedIn, GitHub, and X`,
    `- [Projects](${url('/projects/')}): minikube and other Kubernetes tools, with roles`,
    `- [Achievements](${url('/achievements/')}): Kubernetes, CNCF, and Google awards, with evidence`,
    `- [Talks](${url('/talks/')}): KubeCon and other conference talks, with videos and slides`,
    `- [Blog](${url('/blog/')}): writing on Kubernetes and the cloud-native community`,
    '',
    '## Blog posts',
    '',
    ...posts.map((post) => `- [${post.data.title}](${url(`/blog/${post.id}/`)}): ${post.data.description}`),
    '',
    '## Recorded talks',
    '',
    ...recordedTalks.map((talk) => `- [${talk.Title.trim()}](${youtubeUrl(talk.Youtube)}): ${talk.Conference}`),
    '',
    '## Open-source projects',
    '',
    ...projects.map((repo) => `- [${repo['Repo / Project']}](${repo.URL}): ${repo['Role / relationship']}`),
    '',
    '## Elsewhere',
    '',
    '- [GitHub](https://github.com/medyagh)',
    '- [LinkedIn](https://www.linkedin.com/in/medyagh/)',
    '- [CNCF contributor card](https://contribcard.cncf.io/medyagh)',
    `- [RSS feed](${url('/rss.xml')})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
