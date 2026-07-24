import { useState, useEffect } from 'react';

export interface Media {
  id: string;
  url: string;
  alt: string;
}

export interface Service {
  service: string;
  id: string;
}

export interface Tag {
  tag: string;
  id: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  result?: string;
  description: string;
  imageUrl: Media;
  tags: Tag[];
  services: Service[];
  clientCtaUrl?: string;
}

export interface Author {
  name: string;
  role: string;
  avatarUrl?: Media;
}

export interface PageContent {
  title: string;
  subtitle: string;
  heroImage?: string;
}

const API_URL = 'http://localhost:3000/api';

export function useProjects() {
  const [data, setData] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/projects?depth=1`)
      .then(res => res.json())
      .then(json => {
        setData(json.docs || []);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Error fetching projects:', err);
        setError(err);
        setIsLoading(false);
      });
  }, []);

  return { data, isLoading, error };
}

export function useProject(slug: string) {
  const [data, setData] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!slug) return;
    
    fetch(`${API_URL}/projects?where[slug][equals]=${slug}&depth=1`)
      .then(res => res.json())
      .then(json => {
        setData(json.docs && json.docs.length > 0 ? json.docs[0] : null);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Error fetching project:', err);
        setError(err);
        setIsLoading(false);
      });
  }, [slug]);

  return { data, isLoading, error };
}
