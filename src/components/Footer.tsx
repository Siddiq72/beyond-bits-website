import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-outline-subtle">
      <div className="max-w-[1200px] mx-auto px-lg py-lg flex flex-col gap-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-lg">
          <div className="flex flex-col sm:flex-row sm:items-center gap-md">
            <img
              src="/logo.jpeg"
              alt="Beyond Bits (BNB) — Shape What's Next logo"
              className="h-[56px] w-auto object-contain shrink-0 self-start"
            />
            <p className="font-body text-body-sm text-on-surface-muted">
              The Quantum Computing Club of Rajalakshmi Engineering College
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-xs md:gap-sm">
            <Link
              to="/"
              className="inline-flex items-center min-h-[44px] px-md text-on-surface hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-body-sm">Home</span>
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center min-h-[44px] px-md text-on-surface hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-body-sm">About</span>
            </Link>
            <Link
              to="/vision-mission"
              className="inline-flex items-center min-h-[44px] px-md text-on-surface hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-body-sm">Vision &amp; Mission</span>
            </Link>
            <Link
              to="/team"
              className="inline-flex items-center min-h-[44px] px-md text-on-surface hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-body-sm">Team</span>
            </Link>
          </nav>
        </div>

        <div className="pt-sm border-t border-outline-subtle">
          <p className="font-body text-body-sm text-on-surface-muted">
            © 2026 Beyond Bits
          </p>
        </div>
      </div>
    </footer>
  );
};
