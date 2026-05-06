'use client';

import React from 'react';

interface Project {
  name: string;
  description: string;
  tech: string[];
}

interface ProjectsProps {
  projects: Project[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const imageUrls = [
    '/assets/images/img_rectangle_369_1.png',
    '/assets/images/img_rectangle_369_396x836.png',
    '/assets/images/img_rectangle_1.png',
  ];

  return (
    <section id="projects" className="projects-section py-20 bg-[var(--projects-background)] section-border-top">
      <h2 className="text-4xl font-bold mb-12">My Works</h2>
      <div className="grid gap-[var(--projects-grid-gap)]">
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-row flex flex-col md:flex-row gap-8 md:gap-12 pb-10
                       border-b-[var(--layout-border-style)] last:border-b-0"
          >
            <div className="md:w-1/2 flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-bold uppercase tracking-wide mb-4 text-primary">{project.name}</h3>
                <p className="text-lg text-text leading-relaxed mb-6">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((techItem, techIndex) => (
                  <span
                    key={techIndex}
                    className="tech-tag inline-block bg-[var(--color-white)] text-text text-sm px-3 py-1 rounded-full
                                border-[var(--layout-border-style)] shadow-sm"
                  >
                    {techItem}
                  </span>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center items-center">
              <img
                src={imageUrls[index % imageUrls.length]}
                alt={`Screenshot of ${project.name}`}
                className="w-full h-full object-cover rounded-[var(--projects-card-border-radius)]
                           min-h-[var(--projects-featured-image-min-height)] shadow-[var(--layout-shadow)]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;