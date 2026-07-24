import React, { useEffect, useState, useMemo } from 'react';
import type { SitePage } from '../data/sitePages';
import { useProjects, Project } from '../data/cms';
import { ProjectCard } from './ui/ProjectCard';
import { Footer } from './ui/Footer';
import { useLocation } from 'react-router-dom';
import parse, { domToReact, Element, HTMLReactParserOptions } from 'html-react-parser';

export interface FramerPageFrameProps {
  readonly page: SitePage;
}

export function FramerPageFrame({ page }: FramerPageFrameProps): React.ReactElement {
  const location = useLocation();
  const { data: projects, isLoading } = useProjects();
  const [htmlContent, setHtmlContent] = useState<string>('');

  useEffect(() => {
    // Fetch the raw HTML content from the static site directory
    fetch(page.sourcePath)
      .then(res => res.text())
      .then(text => {
        setHtmlContent(text);
      })
      .catch(console.error);
  }, [page.sourcePath]);

  // Use useMemo to avoid re-parsing on every re-render unless necessary
  const parsedContent = useMemo(() => {
    if (!htmlContent || isLoading) return null;

    const isProjectDetails = location.pathname.startsWith('/projects/') && location.pathname !== '/projects';
    let currentProject: Project | null = null;
    let nextProject: Project | null = null;

    if (isProjectDetails && projects) {
      const slugMatch = location.pathname.split('/').pop();
      const foundProject = projects.find(p => p.slug === slugMatch);
      if (foundProject) {
        currentProject = foundProject;
        const idx = projects.findIndex(p => p.id === foundProject.id);
        nextProject = projects[(idx + 1) % projects.length] || null;
      }
    }

    const options: HTMLReactParserOptions = {
      replace: (domNode) => {
        if (domNode instanceof Element) {
          // Home Page Projects Container
          if (domNode.attribs && domNode.attribs.id === 'projects' && domNode.attribs.class?.includes('framer-1mebosk')) {
            return (
              <div id="projects" className={domNode.attribs.class}>
                {projects?.map((p, i) => (
                  <div key={p.id} style={{ marginBottom: '24px' }}>
                    <ProjectCard project={p} index={i} isDark={true} />
                  </div>
                ))}
              </div>
            );
          }

          // Projects List Page Container
          if (domNode.attribs && domNode.attribs.class === 'framer-1gpzu8k') {
            return (
              <div className={domNode.attribs.class}>
                {projects?.map((p, i) => (
                  <div key={p.id} style={{ marginBottom: '40px' }}>
                    <ProjectCard project={p} index={i} isDark={false} />
                  </div>
                ))}
              </div>
            );
          }

          // Project Details Page replacements
          if (isProjectDetails && currentProject) {
            // Replace Title
            if (domNode.name === 'h1' && (domNode.parent as Element)?.attribs?.class?.includes('framer-1wfgtib')) {
              return <h1 {...domNode.attribs}>{currentProject.title}</h1>;
            }

            // Replace Category
            if (domNode.name === 'p' && (domNode.parent as Element)?.attribs?.class?.includes('framer-tep8td')) {
              return <p {...domNode.attribs}>{currentProject.category}</p>;
            }

            // Replace Services
            if (domNode.name === 'p' && (domNode.parent as Element)?.attribs?.class?.includes('framer-w0dcu2')) {
              return <p {...domNode.attribs}>{currentProject.services?.map((s: any) => s.service).join(', ') || ''}</p>;
            }

            // Replace Result heading
            if (domNode.name === 'p' && (domNode.parent?.parent as Element)?.attribs?.class?.includes('framer-vyv8zu')) {
               return <p {...domNode.attribs}>{currentProject.result}</p>;
            }

            // Replace Description
            if (domNode.name === 'p' && (domNode.parent?.parent as Element)?.attribs?.class?.includes('framer-pc78gu')) {
               return <p {...domNode.attribs}>{currentProject.description}</p>;
            }

            // Replace Main Image
            if (domNode.name === 'img' && (domNode.parent?.parent as Element)?.attribs?.class?.includes('framer-29rerc')) {
              if (currentProject.imageUrl?.url) {
                const updatedAttribs = { ...domNode.attribs };
                updatedAttribs.src = `http://localhost:3000${currentProject.imageUrl.url}`;
                updatedAttribs.srcset = '';
                return <img {...updatedAttribs} />;
              }
            }

            // Replace Website Visit Link
            if (domNode.name === 'a' && (domNode.parent as Element)?.attribs?.class?.includes('framer-1di1jrl-container')) {
              if (currentProject.clientCtaUrl) {
                const updatedAttribs = { ...domNode.attribs };
                updatedAttribs.href = currentProject.clientCtaUrl;
                updatedAttribs.target = '_blank';
                return <a {...updatedAttribs}>{domNode.children && domToReact(domNode.children as any, options)}</a>;
              }
            }

            // Replace "Next in queue"
            if (domNode.attribs && domNode.attribs.class?.includes('framer-2ormbz') && domNode.attribs['data-border'] === 'true') {
              if (nextProject) {
                return (
                  <div className={domNode.attribs.class} style={{ width: '100%' }}>
                    <ProjectCard project={nextProject} index={0} isDark={false} />
                  </div>
                );
              }
            }
          }

          // Hide the static footer so we don't duplicate it
          if (domNode.name === 'footer' && domNode.attribs?.class?.includes('framer-sytJQ')) {
             return <></>;
          }
        }
      }
    };

    return parse(htmlContent, options);
  }, [htmlContent, isLoading, projects, location.pathname]);

  if (!htmlContent || isLoading) {
    return <div style={{ height: '100vh', width: '100vw', background: '#fff' }} />;
  }

  // Render the parsed HTML tree directly as a React component!
  return (
    <div className="framer-react-root" style={{ width: '100%', minHeight: '100vh', background: '#ffffff', overflowX: 'hidden' }}>
      {parsedContent}
      <Footer />
    </div>
  );
}
