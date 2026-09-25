import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectDetails from './ProjectDetails';
import projectsData from '../data/projects.json';
import projectDetailsData from '../data/project_details.json';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleProjectClick = (project) => {
    const details = projectDetailsData.find(p => p.id === project.id);
    setSelectedProject(details || project);
  };

  return (
    <section id="projects" className="pt-20 pb-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-white">
          Featured <span className="text-[#a3e635]">Projects</span>
        </h2>
        <p className="text-white/50 text-center text-base sm:text-lg mb-14 max-w-2xl mx-auto font-light">
          Production-ready platforms built with scalable MERN architectures, real-time messaging, and AI integrations.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projectsData.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={handleProjectClick}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetails 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
};

export default Projects;
