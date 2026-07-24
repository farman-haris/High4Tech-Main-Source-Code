import { Link } from 'react-router-dom';
import { Project } from '../../data/cms';

interface ProjectCardProps {
  project: Project;
  index?: number;
  isDark?: boolean;
}

export function ProjectCard({ project, index = 0, isDark = false }: ProjectCardProps) {
  const dateObj = new Date(project.date);
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const cardClass = isDark ? "framer-1s2xigy framer-lux5qc" : "framer-1yr5j7z framer-1td1jnv";
  
  return (
    <Link 
      className={cardClass}
      to={`/projects/${project.slug}`} 
      style={isDark ? { backgroundColor: 'rgb(17, 17, 17)', willChange: 'transform', opacity: 1, transform: 'none' } : { willChange: 'transform', opacity: 1, transform: 'none' }}
    >
      <div className="framer-156fxzs" data-framer-name="image">
        <div data-framer-background-image-wrapper="true" style={{ position: 'absolute', borderRadius: 'inherit', WebkitMaskImage: 'inherit', maskImage: 'inherit', inset: 0 }}>
          <img 
            decoding="auto" 
            loading="lazy" 
            src={project.imageUrl?.url ? `http://localhost:3000${project.imageUrl.url}` : ''} 
            alt={project.title} 
            style={{ display: 'block', width: '100%', height: '100%', borderRadius: 'inherit', objectPosition: 'center center', objectFit: 'cover' }} 
          />
        </div>
      </div>
      
      <div className="framer-8iekc2" data-framer-name="text">
        <div className="framer-1veydc2">
          <div className="framer-1hq6d1t" data-framer-name="category">
            <div className="framer-4jcpco" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
              <p className="framer-text framer-styles-preset-l73cwe" data-styles-preset="gGgQK66cV">
                {'{'}
              </p>
            </div>
            <div className="framer-pxj3xc" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
              <p className="framer-text framer-styles-preset-l73cwe" data-styles-preset="gGgQK66cV">
                {project.category}
              </p>
            </div>
            <div className="framer-lvjaq7" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
              <p className="framer-text framer-styles-preset-l73cwe" data-styles-preset="gGgQK66cV">
                {'}'}
              </p>
            </div>
          </div>
          <div className="framer-ik3k6o" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
            <p className="framer-text framer-styles-preset-1thpjjx" data-styles-preset="rKEhgK_iS">
              <time dateTime={project.date}>{formattedDate}</time>
            </p>
          </div>
        </div>
        
        <div className="framer-1huner7">
          <div className="framer-kkmmbv">
            <div className="framer-2pg5c9" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
              <h2 className="framer-text framer-styles-preset-z6g7sj" data-styles-preset="vHDU6uEbH">
                {project.title}
              </h2>
            </div>
            {project.result && (
              <div className="framer-yd5khx" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                <h3 className="framer-text framer-styles-preset-1iyizo4" data-styles-preset="VnEcUSLXR" style={{ '--framer-text-color': 'rgba(47, 47, 47, 0.5)' } as any}>
                  {project.result}
                </h3>
              </div>
            )}
          </div>
          
          <div className="framer-1ek8ldo" data-framer-name="Button">
            <div className="framer-1ym6wfl">
              <div className="framer-1mza6hp-container">
                <div style={{ display: 'contents' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" focusable="false" color="var(--token-8303387e-d4c2-4989-af33-54d2c870c7ac, rgb(47, 47, 47))" style={{ userSelect: 'none', width: '100%', height: '100%', display: 'inline-block', fill: 'var(--token-8303387e-d4c2-4989-af33-54d2c870c7ac, rgb(47, 47, 47))', color: 'var(--token-8303387e-d4c2-4989-af33-54d2c870c7ac, rgb(47, 47, 47))', flexShrink: 0 }}>
                    <g color="var(--token-8303387e-d4c2-4989-af33-54d2c870c7ac, rgb(47, 47, 47))" fontWeight="regular">
                      <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <div className="framer-b46uhd">
              <div className="framer-smi67p" data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
                <p className="framer-text framer-styles-preset-1299tay" data-styles-preset="wAv3gn1J4" style={{ '--framer-text-color': 'var(--token-31ac618e-2676-4a39-9320-7a3775f1f04b, rgb(255, 255, 255))' } as any}>
                  Learn more
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
