import { PageLayout } from '../components/layout/PageLayout';
import { HeroSection } from '../components/sections/HeroSection';
import { ProjectCard } from '../components/ui/ProjectCard';
import { useProjects } from '../data/cms';
import { motion } from 'framer-motion';

export function Home() {
  const { data: projects } = useProjects();

  return (
    <PageLayout>
      <HeroSection />
      
      <section className="py-24 bg-dark relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16 md:mb-24"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Selected <span className="text-primary">Work</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl">
              We partner with forward-thinking companies to craft digital products that make a difference.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
