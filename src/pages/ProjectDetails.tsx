import { useParams, Navigate } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { useProject, useProjects } from '../data/cms';
import { ProjectCard } from '../components/ui/ProjectCard';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { data: project, isLoading: projectLoading } = useProject(slug || '');
  const { data: allProjects, isLoading: allLoading } = useProjects();

  if (projectLoading || allLoading) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </PageLayout>
    );
  }

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  // Find the next project in queue
  const currentIndex = allProjects.findIndex(p => p.id === project.id);
  const nextProject = allProjects.length > 1 && currentIndex !== -1
    ? allProjects[(currentIndex + 1) % allProjects.length]
    : null;

  return (
    <PageLayout>
      <main className="framer-kpchjb" data-framer-name="Main">
        <div className="framer-1wfgtib" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ opacity: 1, transform: 'translateY(0px)', transition: 'all 0.5s ease-out' }}>
          <h1 className="framer-text framer-styles-preset-xbma2r" data-styles-preset="StwJJWChQ" style={{ '--framer-text-alignment': 'left' } as any}>
            {project.title}
          </h1>
        </div>
        
        <div className="framer-daq94t" data-framer-name="Content" style={{ opacity: 1, transform: 'translateY(0px)', transition: 'all 0.5s ease-out 0.1s' }}>
          <div className="framer-13zblwx" data-framer-name="info">
            <div className="framer-91ib87" data-framer-name="in short">
              <div className="framer-14w2gpg" data-framer-name="items">
                
                <div className="framer-1y9rm0n" data-framer-name="text">
                  <div className="framer-11necxy" data-framer-name="Framer" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                    <p className="framer-text framer-styles-preset-1299tay" data-styles-preset="wAv3gn1J4">Services</p>
                  </div>
                  <div className="framer-w0dcu2" data-framer-name="No-code website builder" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                    <p className="framer-text framer-styles-preset-1fg8wyq" data-styles-preset="MS67AoHSQ">
                      {project.services?.map(s => s.service).join(', ')}
                    </p>
                  </div>
                </div>
                
                <div className="framer-717j1l"></div>
                
                <div className="framer-p5stg6" data-framer-name="text">
                  <div className="framer-l5an8e" data-framer-name="Framer" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                    <p className="framer-text framer-styles-preset-1299tay" data-styles-preset="wAv3gn1J4">Category</p>
                  </div>
                  <div className="framer-tep8td" data-framer-name="No-code website builder" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                    <p className="framer-text framer-styles-preset-1fg8wyq" data-styles-preset="MS67AoHSQ">
                      {project.category}
                    </p>
                  </div>
                </div>
                
                <div className="framer-dpj379"></div>
                
                <div className="framer-8zbhbw" data-framer-name="text">
                  <div className="framer-lmj3rp" data-framer-name="Framer" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                    <p className="framer-text framer-styles-preset-1299tay" data-styles-preset="wAv3gn1J4">Date</p>
                  </div>
                  <div className="framer-ajcn5a" data-framer-name="No-code website builder" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                    <p className="framer-text framer-styles-preset-1fg8wyq" data-styles-preset="MS67AoHSQ">
                      {new Date(project.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
              </div>
              
              {project.clientCtaUrl && (
                <div className="framer-1di1jrl-container">
                  <a className="framer-c333K framer-y4yum6 framer-v-1qt9kwa framer-19sxp9s" data-framer-name="Green small" href={project.clientCtaUrl} target="_blank" rel="noopener" style={{ backgroundColor: 'var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(130, 255, 31))', width: '100%', borderRadius: '35px', boxShadow: '0px 12px 40px 0px rgba(249, 115, 40, 0.32)' }}>
                    <div className="framer-1f5tne9">
                      <div className="framer-5zi0ly" data-framer-component-type="RichTextContainer" style={{ '--extracted-r6o4lv': 'var(--token-31ac618e-2676-4a39-9320-7a3775f1f04b, rgb(255, 255, 255))', transform: 'none' } as any}>
                        <p className="framer-text" style={{ fontFamily: '"Manrope", sans-serif', fontSize: '19px', fontWeight: 600, color: 'rgb(255, 255, 255)' }}>
                          Visit website
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
              )}
            </div>
          </div>
          
          <article className="framer-13ao1uk" data-framer-name="article">
            <div className="framer-c1w8w3" data-framer-name="top text">
              <div className="framer-vyv8zu" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                <p className="framer-text framer-styles-preset-1jlpb26" data-styles-preset="yzLF2slZF">
                  {project.result}
                </p>
              </div>
              <div className="framer-pc78gu" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                <p className="framer-text framer-styles-preset-xlc69s" data-styles-preset="pGKqFelCS">
                  {project.description}
                </p>
              </div>
            </div>
            
            <div className="framer-29rerc" data-framer-name="img1" style={{ position: 'relative', marginTop: '60px', borderRadius: '30px', overflow: 'hidden', height: '600px' }}>
              <div style={{ position: 'absolute', inset: 0 }} data-framer-background-image-wrapper="true">
                <img src={project.imageUrl?.url ? `http://localhost:3000${project.imageUrl.url}` : ''} alt={project.title} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </article>
        </div>

        {nextProject && (
          <div className="framer-1fdor4k" data-framer-name="Latest" style={{ marginTop: '120px' }}>
            <div className="framer-hmehyn" data-framer-name="heading" style={{ opacity: 1, transform: 'none' }}>
              <div className="framer-jwb7kh" data-framer-name="pre-heading">
                <div className="framer-1b6vxzi" data-framer-name="Ellipse 2"></div>
                <div className="framer-1kazxa7" data-framer-name="Available for freelance" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                  <p className="framer-text framer-styles-preset-jlz3n4" data-styles-preset="ZB77kTEoK" style={{ color: 'rgba(0, 0, 0, 0.5)' }}>Latest projects</p>
                </div>
              </div>
              <div>
                <div className="framer-1ys7njb" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                  <h2 className="framer-text framer-styles-preset-1022wn1" data-styles-preset="uIKGGz_DG" style={{ color: 'rgb(47, 47, 47)' }}>Next in queue</h2>
                </div>
              </div>
            </div>
            
            <div className="framer-2ormbz" data-border="true" style={{ position: 'relative', marginTop: '40px', minHeight: '500px' }}>
              <ProjectCard project={nextProject} index={0} />
            </div>
          </div>
        )}
      </main>
    </PageLayout>
  );
}
