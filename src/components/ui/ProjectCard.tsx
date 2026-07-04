import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Project } from '../../data/cms';
import { ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative flex flex-col bg-[#1a1a1a] rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 bg-dark/20 group-hover:bg-transparent transition-colors z-10" />
        <img
          src={project.imageUrl}
          alt={project.title}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-4 left-4 z-20 flex gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 text-xs font-medium bg-dark/80 backdrop-blur-md text-white rounded-full border border-white/10">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-3 mb-6 flex-grow">
          {project.description}
        </p>
        
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center text-sm font-medium text-white group-hover:text-primary transition-colors mt-auto"
        >
          View Case Study
          <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
