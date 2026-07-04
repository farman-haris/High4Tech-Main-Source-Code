import { PageLayout } from '../components/layout/PageLayout';
import { ProjectCard } from '../components/ui/ProjectCard';
import { useProjects } from '../data/cms';
import { motion } from 'framer-motion';

export function Projects() {
  const { data: projects } = useProjects();

  return (
    <PageLayout>
      <section className="py-24 bg-dark min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 md:mb-24 text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-primary">Projects</span>
            </h1>
            <p className="text-gray-400 text-xl leading-relaxed">
              Explore our portfolio of digital experiences, crafted with precision, passion, and purpose.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
