export type SitePageId =
  | 'home'
  | 'projects'
  | 'contact'
  | 'evergreen-solutions'
  | 'silverlynx-technologies'
  | 'echostream-entertainment'
  | 'pulsetech-innovations';

export interface SitePage {
  readonly id: SitePageId;
  readonly title: string;
  readonly route: string;
  readonly sourcePath: string;
}

export const sitePages: readonly SitePage[] = [
  {
    "id": "home",
    "title": "High4Tech | Design & Development",
    "route": "/",
    "sourcePath": "/site/index.html"
  },
  {
    "id": "projects",
    "title": "Projects | High4Tech",
    "route": "/projects",
    "sourcePath": "/site/projects.html"
  },
  {
    "id": "contact",
    "title": "Contact | High4Tech",
    "route": "/contact",
    "sourcePath": "/site/contact.html"
  },
  {
    "id": "evergreen-solutions",
    "title": "Evergreen Solutions | High4Tech",
    "route": "/projects/evergreen-solutions",
    "sourcePath": "/site/projects/evergreen-solutions.html"
  },
  {
    "id": "silverlynx-technologies",
    "title": "Silverlynx Technologies | High4Tech",
    "route": "/projects/silverlynx-technologies",
    "sourcePath": "/site/projects/silverlynx-technologies.html"
  },
  {
    "id": "echostream-entertainment",
    "title": "Echostream Entertainment | High4Tech",
    "route": "/projects/echostream-entertainment",
    "sourcePath": "/site/projects/echostream-entertainment.html"
  },
  {
    "id": "pulsetech-innovations",
    "title": "Pulsetech Innovations | High4Tech",
    "route": "/projects/pulsetech-innovations",
    "sourcePath": "/site/projects/pulsetech-innovations.html"
  }
] as const;

export const fallbackPage: SitePage = {
  id: 'home',
  title: 'High4Tech | Design & Development',
  route: '/',
  sourcePath: '/site/index.html'
};

export function resolvePage(pathname: string): SitePage {
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  return sitePages.find((page: SitePage): boolean => page.route === normalizedPath) ?? fallbackPage;
}
