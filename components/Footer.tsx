'use client';

import React from 'react';
import Link from 'next/link';

interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
}

interface FooterProps {
  contact: ContactInfo;
}

const Footer: React.FC<FooterProps> = ({ contact }) => {
  return (
    <footer className="main-footer bg-[var(--footer-background)] py-[var(--footer-padding-y)] section-border-top">
      <div className="max-w-[var(--layout-max-width)] mx-auto px-[var(--layout-padding-x)] mobile:px-[var(--responsive-mobile-padding-x)]">
        {/* Top line: copyright + email chip */}
        <div className="flex flex-col sm:flex-row items-center justify-between pb-8">
          <p className="text-sm text-[var(--footer-text-color)] mb-4 sm:mb-0">© {new Date().getFullYear()} All rights reserved</p>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center px-4 py-2 border-[var(--layout-border-style)] rounded-full
                       text-sm text-[var(--footer-text-color)] hover:text-primary transition-colors duration-200"
          >
            {contact.email}
          </a>
        </div>
      </div>
      {/* Bottom: dense multicolor pixel-grid mosaic strip */}
      <div className="mosaic-strip mt-8"></div>
    </footer>
  );
};

export default Footer;