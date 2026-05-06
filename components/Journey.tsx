'use client';

import React from 'react';

// This component is created to adhere to the ADIZEN FIGMA LAYOUT CONTRACT
// which specifies a "JOURNEY SECTION" with a timeline.
// However, the provided portfolio data does not contain a "journey" array.
// Therefore, this component will display a placeholder.

const Journey: React.FC = () => {
  return (
    <section id="journey" className="journey-section py-20 bg-[var(--color-white)] section-border-top">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="md:w-1/3">
          <h2 className="text-4xl font-bold mb-8">My Journey</h2>
          <p className="text-lg text-secondary">
            A look into my professional and academic path, highlighting key milestones and growth.
          </p>
        </div>
        <div className="md:w-2/3">
          <div className="space-y-8">
            {/* Placeholder for journey timeline items */}
            <div className="journey-card p-6 bg-[var(--projects-card-background)] rounded-[var(--projects-card-border-radius)] shadow-sm border-[var(--layout-border-style)]">
              <div className="flex items-center mb-3">
                <img src="/assets/images/img_icon_building_2.svg" alt="Institution icon" className="w-8 h-8 mr-4 p-1 bg-primary rounded-full" />
                <h3 className="text-xl font-semibold">Future Milestones</h3>
                <span className="ml-auto text-sm text-secondary">Coming Soon</span>
              </div>
              <p className="text-md text-text">
                Details about academic achievements, professional roles, and key projects will be updated here.
                Stay tuned for an evolving timeline of my development journey!
              </p>
            </div>
            {/* Add more placeholder items if desired for visual density */}
            <div className="journey-card p-6 bg-[var(--projects-card-background)] rounded-[var(--projects-card-border-radius)] shadow-sm border-[var(--layout-border-style)]">
              <div className="flex items-center mb-3">
                <img src="/assets/images/img_subtract.svg" alt="Project icon" className="w-8 h-8 mr-4 p-1 bg-accent rounded-full" />
                <h3 className="text-xl font-semibold">New Adventures</h3>
                <span className="ml-auto text-sm text-secondary">Ongoing</span>
              </div>
              <p className="text-md text-text">
                Actively exploring new technologies and contributing to open-source projects. Eager to take on challenging roles that foster continuous learning and innovation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;