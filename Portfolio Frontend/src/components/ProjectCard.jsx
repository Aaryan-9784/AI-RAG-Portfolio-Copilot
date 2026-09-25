import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';

const ProjectCard = ({ project, onClick }) => {
  return (
    <motion.div
      className="relative flex flex-col justify-between h-[440px] w-full rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden group hover:border-[#a3e635]/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(163,230,53,0.15)] cursor-pointer"
      onClick={() => onClick(project)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
    >
      {/* Background Image with Dynamic Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={project.cover_image}
          alt={project.title}
          className="w-full h-full object-cover opacity-25 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-black/50" />
      </div>

      {/* Top Header inside Card */}
      <div className="relative z-10 p-6 sm:p-8 flex justify-between items-center gap-3">
        <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#a3e635]/15 text-[#a3e635] border border-[#a3e635]/30">
          {project.category}
        </span>

        {/* Quick External Links (stopPropagation so card click doesn't trigger modal) */}
        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/10 text-white/80 hover:bg-[#a3e635] hover:text-black transition-all hover:scale-110"
              title="Live Demo"
              aria-label="Live Demo"
            >
              <FaExternalLinkAlt size={13} />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/10 text-white/80 hover:bg-[#a3e635] hover:text-black transition-all hover:scale-110"
              title="Source Code"
              aria-label="Source Code"
            >
              <FaGithub size={15} />
            </a>
          )}
        </div>
      </div>

      {/* Middle & Bottom Content */}
      <div className="relative z-10 p-6 sm:p-8 pt-0 flex flex-col justify-end space-y-4">
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#a3e635] transition-colors duration-300 leading-snug">
            {project.title}
          </h3>
          <p className="text-white/70 text-sm sm:text-base font-light line-clamp-2 mt-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Tags */}
        {project.tags && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-white/5 border border-white/10 text-white/80"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Link Footer */}
        <div className="pt-2 flex items-center justify-between border-t border-white/10">
          <span className="text-[#a3e635] text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
            Explore Details & System Architecture
            <HiArrowRight className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
