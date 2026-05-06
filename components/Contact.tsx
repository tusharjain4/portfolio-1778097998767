'use client';

import React from 'react';

interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
}

interface ContactProps {
  contact: ContactInfo;
}

const Contact: React.FC<ContactProps> = ({ contact }) => {
  return (
    <section id="contact" className="contact-section py-[var(--contact-padding-y)] bg-[var(--contact-background)] text-[var(--color-text)] section-border-top">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Let&apos;s Connect</h2>
        <p className="text-lg leading-relaxed text-secondary mb-12">
          I&apos;m always open to new opportunities, collaborations, and conversations.
          Feel free to reach out via email or connect with me on professional networks.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
          <a
            href={`mailto:${contact.email}`}
            className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:scale-[1.05] transition-transform duration-200"
          >
            Email Me
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-transparent text-text border-[var(--contact-input-border)] rounded-lg font-medium hover:scale-[1.05] transition-transform duration-200"
          >
            LinkedIn
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-transparent text-text border-[var(--contact-input-border)] rounded-lg font-medium hover:scale-[1.05] transition-transform duration-200"
          >
            GitHub
          </a>
        </div>

        <p className="text-md text-secondary">
          I look forward to hearing from you!
        </p>
      </div>
    </section>
  );
};

export default Contact;