'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Journey from '@/components/Journey';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import portfolioData from '@/data/portfolio.json';

export default function Home() {
  const data = portfolioData;

  return (
    <div className="min-h-screen bg-background text-text font-body overflow-hidden">
      <Navbar name={data.name} />
      <main className="max-w-[var(--layout-max-width)] mx-auto px-[var(--layout-padding-x)] mobile:px-[var(--responsive-mobile-padding-x)]">
        <Hero
          name={data.name}
          role={data.role}
          tagline={data.tagline}
        />
        <About
          about={data.about}
          experience={data.experience}
          currentRole={data.currentRole}
          highlights={data.highlights}
        />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        {/* Journey section is part of the template contract but no data is provided, so it remains minimal */}
        <Journey />
        <Contact contact={data.contact} />
      </main>
      <Footer contact={data.contact} />
    </div>
  );
}