'use client';

import React from 'react';

interface HeroProps {
  name: string;
  role: string;
  tagline: string;
}

const Hero: React.FC<HeroProps> = ({ name, role, tagline }) => {
  const [firstName, ...lastNameParts] = name.split(' ');
  const lastName = lastNameParts.join(' ');

  const [mainRole, ...extraRoles] = role.split(' '); // Assuming 'Software Developer' -> 'Software', 'Developer'
  const pillRoles = extraRoles.length > 0 ? extraRoles : ['Developer']; // Fallback if role is single word

  return (
    <section id="home" className="hero-section min-h-[var(--hero-min-height)] flex flex-col justify-center items-center py-20 relative">
      <div className="relative w-full text-center sm:text-left">
        {/* Row 1: "Hello" + pills */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-between mb-4">
          <h1
            className="text-[var(--hero-title-scale)] font-black leading-[var(--hero-line-height)]
                     text-text drop-shadow-sm w-full sm:w-auto"
          >
            Hello
          </h1>
          <div className="flex flex-wrap justify-center sm:justify-end gap-3 mt-4 sm:mt-0 sm:w-auto">
            <span className="pill">Software</span>
            <span className="pill">Developer</span>
          </div>
        </div>

        {/* Row 2: "I'm" and "Name" */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-between">
          <h1
            className="text-[var(--hero-title-scale)] font-black leading-[var(--hero-line-height)]
                     text-text drop-shadow-sm w-full sm:w-auto"
          >
            I&apos;m <span className="text-primary">{firstName}</span>
          </h1>
          <h1
            className="text-[var(--hero-title-scale)] font-black leading-[var(--hero-line-height)]
                     text-text drop-shadow-sm w-full sm:w-auto sm:text-right"
          >
            {lastName}
          </h1>
        </div>
      </div>

      {/* Third row: "Scroll to explore", hero image, right-side paragraph copy */}
      <div className="mt-16 w-full flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
        <div className="flex flex-col items-center md:items-start text-center md:text-left md:w-1/4">
          <p className="text-sm text-secondary mb-2 underline">Scroll to explore</p>
          <img src="/assets/images/img_line_container.svg" alt="Scroll indicator line" className="w-12 h-auto hidden md:block" />
        </div>

        <div className="w-full md:w-2/4 flex justify-center">
          <img
            src="/assets/images/img_rectangle_369.png"
            alt="Pooja R. Sonar portrait"
            className="w-full max-w-xs md:max-w-md lg:max-w-lg rounded-2xl shadow-lg border-[var(--layout-border-style)]"
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="md:w-1/4 text-center md:text-right">
          <p className="text-lg text-secondary leading-relaxed">
            {tagline}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;