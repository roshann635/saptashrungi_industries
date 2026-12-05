import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project, index = 0 }) => {
  const imageUrl = project.images?.[0]?.url || `/images/projects/${project.slug}.svg`;
  const categoryName = project.category || '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative rounded-xl overflow-hidden bg-charcoal aspect-[4/3]"
    >
      <Link to={`/projects/${project.slug}`} className="block w-full h-full bg-[#102F29]">
        <img
          src={imageUrl}
          alt={project.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `/images/projects/${project.slug}.svg`;
          }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
          {categoryName && (
            <span className="inline-block w-fit bg-wood/90 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3 backdrop-blur-sm">
              {categoryName}
            </span>
          )}
          <h3 className="font-heading text-xl md:text-2xl font-bold text-white group-hover:text-wood-light transition-colors">
            {project.title}
          </h3>
          {project.location && (
            <div className="flex items-center gap-1.5 mt-2 text-sm text-white/70">
              <MapPin className="w-3.5 h-3.5" />
              {project.location}
            </div>
          )}
          <div className="mt-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-wood-light">
              View Project <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
