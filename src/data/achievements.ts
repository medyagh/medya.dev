import data from './parsed_excel.json';

export const featuredAchievements = [
  {
    id: 'kubernetes-contributor-award-2026',
    title: 'Kubernetes Contributor Award 2026',
    organization: 'Kubernetes',
    gallery: [
      {
        thumbnail: '/kubecon-2026-award-cropped-small.webp',
        full: '/kubecon-2026-award-cropped.webp',
        alt: 'Medya Ghazizadeh receives a Kubernetes contributor award at KubeCon North America 2026',
      },
      {
        thumbnail: '/kubecon-2026-award-group-small.webp',
        full: '/kubecon-2026-award-group.webp',
        alt: 'Kubernetes contributors pose together after receiving awards at KubeCon North America 2026',
      },
    ],
    image: '/kubecon-2026-award-cropped-small.webp',
    imageFull: '/kubecon-2026-award-cropped.webp',
    imageAlt: 'Medya Ghazizadeh receives a Kubernetes contributor award at KubeCon North America 2026',
    date: 'KubeCon NA 2026 Maintainers Summit',
    description: 'Recognized for more than seven years of leading the Minikube project (SIG Cluster Lifecycle).',
    link: 'https://www.kubernetes.dev/community/awards/2026/#cluster-lifecycle',
    linkLabel: 'View official award listing',
  },
  {
    id: 'cncf-contributor-card',
    title: 'CNCF Contributor Card',
    organization: 'CNCF',
    image: '/cncf-contributor-card-2026-small.webp',
    imageFull: '/cncf-contributor-card-2026.png',
    imageAlt: 'CNCF Contributor Card for medyagh — 7.5k contributions to 36 repositories over 10 years',
    imageFit: 'contain',
    imageLink: 'https://contribcard.cncf.io/medyagh',
    description: '7.5k contributions across 36 CNCF repositories, starting with kubernetes/client-go in 2017.',
    link: 'https://contribcard.cncf.io/medyagh',
    linkLabel: 'View Live Card',
  },
];

export const externalAwards = data['Awards and Recognitions'] ?? [];
export const internalAwards = data['(Internal Google) Awards'] ?? [];

export const achievementCount = featuredAchievements.length + externalAwards.length + internalAwards.length;
