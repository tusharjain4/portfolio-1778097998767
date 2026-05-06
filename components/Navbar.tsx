'use client';

import React from 'react';
import Link from 'next/link';

interface NavbarProps {
  name: string;
}

const Navbar: React.FC<NavbarProps> = ({ name }) => {
  const initials = name.split(' ').map(n => n[0]).join('');

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between
                 h-[var(--header-height)] bg-[var(--header-background)]
                 px-[var(--layout-padding-x)] mobile:px-[var(--responsive-mobile-padding-x)]
                 border-b-[var(--layout-border-style)] border-opacity-0 transition-all duration-300"
    >
      <div className="flex items-center">
        <Link href="/" className="text-xl font-bold text-[var(--header-link-color)]">
          {initials}
        </Link>
        <div className="h-6 w-px bg-[var(--color-border)] ml-4 mr-4"></div>
        <span className="text-sm text-[var(--header-link-color)]">
          {name.split(' ').slice(1).join(' ')}
        </span>
      </div>
      <nav className="space-x-8 hidden sm:flex">
        <Link
          href="#home"
          className="text-[var(--header-link-color)] hover:text-[var(--header-link-hover-color)] font-medium transition-colors text-lg"
        >
          Home
        </Link>
        <Link
          href="#projects"
          className="text-[var(--header-link-color)] hover:text-[var(--header-link-hover-color)] font-medium transition-colors text-lg"
        >
          Work
        </Link>
        <Link
          href="#about"
          className="text-[var(--header-link-color)] hover:text-[var(--header-link-hover-color)] font-medium transition-colors text-lg"
        >
          About
        </Link>
      </nav>
      {/* Mobile menu icon (hamburger) would go here if implemented, for a minimal approach we hide nav on small screens */}
    </header>
  );
};

export default Navbar;