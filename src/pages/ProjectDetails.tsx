import { useParams, Navigate, Link } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { useProject } from '../data/cms';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { data: project } = useProject(slug || '');

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <PageLayout>
      <article className="pb-24">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] flex items-end pb-16">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent z-10" />
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link 
              to="/projects" 
              className="inline-flex items-center text-sm font-medium text-gray-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
            </Link>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="px-4 py-1.5 text-sm font-medium bg-white/10 backdrop-blur-md text-white rounded-full border border-white/20">
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
                {project.title}
              </h1>
            </motion.div>
          </div>
        </section>
        
        {/* Content Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              {project.description}
            </p>
            
            <h2 className="text-3xl font-bold text-white mb-6 mt-12">The Challenge</h2>
            <p className="text-gray-400">
              This is placeholder content for the case study. Once connected to a CMS, this content will be dynamically generated based on the specific project data.
            </p>
            
            <h2 className="text-3xl font-bold text-white mb-6 mt-12">The Solution</h2>
            <p className="text-gray-400">
              The project involved building a fully responsive, highly performant web application utilizing the latest features in React, TailwindCSS, and Framer Motion for delightful interactions.
            </p>
          </motion.div>
        </section>
      </article>
    </PageLayout>
  );
}
