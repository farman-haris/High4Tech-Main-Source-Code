export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

export interface Author {
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface PageContent {
  title: string;
  subtitle: string;
  heroImage?: string;
}

export const mockProjects: Project[] = [
  {
    id: '1',
    slug: 'evergreen-solutions',
    title: 'Evergreen Solutions',
    description: 'A comprehensive eco-friendly dashboard for managing sustainability metrics across enterprise operations.',
    imageUrl: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=2560&auto=format&fit=crop',
    tags: ['Dashboard', 'React', 'SaaS']
  },
  {
    id: '2',
    slug: 'silverlynx-technologies',
    title: 'Silverlynx Technologies',
    description: 'Next-generation fintech application for secure, real-time cross-border transactions and portfolio management.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    tags: ['Fintech', 'Mobile App', 'Security']
  },
  {
    id: '3',
    slug: 'echostream-entertainment',
    title: 'Echostream Entertainment',
    description: 'Immersive media streaming platform featuring AI-driven recommendations and dynamic video encoding.',
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop',
    tags: ['Streaming', 'AI', 'Web']
  }
];

// In the future, replace this with an actual API call (e.g. fetch from Sanity/Contentful)
export function useProjects() {
  return { data: mockProjects, isLoading: false, error: null };
}

export function useProject(slug: string) {
  const project = mockProjects.find(p => p.slug === slug);
  return { data: project, isLoading: false, error: null };
}
