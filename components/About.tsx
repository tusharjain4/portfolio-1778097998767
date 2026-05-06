'use client';

import React from 'react';

interface AboutProps {
  about: string;
  experience: number;
  currentRole: string;
  highlights: string[];
}

const About: React.FC<AboutProps> = ({ about, experience, currentRole, highlights }) => {
  return (
    <section id="about" className="about-section py-[var(--about-padding-y)] bg-[var(--about-background)] text-[var(--about-text-color)] section-border-top">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="md:w-1/2 flex flex-col justify-start">
          <h2 className="text-4xl font-bold mb-8">About Me</h2>
          <p className="text-lg leading-relaxed mb-6">{about}</p>
          <div className="flex flex-col gap-4">
            <p className="text-md font-semibold">
              <span className="text-primary">{experience}+ Years</span> of experience
            </p>
            <p className="text-md font-semibold">
              Currently: <span className="text-primary">{currentRole}</span>
            </p>
          </div>
        </div>

        <div className="md:w-1/2 flex flex-col justify-start">
          <h3 className="text-3xl font-bold mb-6">Highlights</h3>
          <ul className="list-none space-y-4">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-start text-lg">
                <span className="text-primary mr-3 text-2xl leading-none">&bull;</span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;