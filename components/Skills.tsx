'use client';

import React from 'react';

interface SkillCategory {
  name: string;
  skills: string[];
}

interface SkillsProps {
  skills: SkillCategory[];
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <section id="skills" className="skills-section py-20 section-border-top">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="md:w-1/3">
          <h2 className="text-4xl font-bold mb-8">My Skills</h2>
          <p className="text-lg text-secondary">
            A comprehensive overview of my technical expertise, ranging from core programming languages to specialized frameworks and cloud platforms.
          </p>
        </div>
        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {skills.map((category, index) => (
            <div
              key={index}
              className="skill-card p-6 bg-[var(--color-page-background)] rounded-[var(--projects-card-border-radius)]
                         shadow-sm border-[var(--layout-border-style)] flex flex-col"
            >
              <div className="flex items-center mb-4">
                {/* Placeholder icon, replace with specific SVGs if available for each category */}
                <img src="/assets/images/img_frame_410.svg" alt="Skill icon" className="w-10 h-10 mr-4 p-2 bg-primary rounded-full" />
                <h3 className="text-2xl font-semibold">{category.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="skill-tag inline-block bg-[var(--color-white)] text-text text-sm px-3 py-1 rounded-full
                                border-[var(--layout-border-style)] shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;