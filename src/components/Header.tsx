import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export const Header: React.FC = () => {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Vision & Mission', path: '/vision-mission' },
    { name: 'Team', path: '/team' },
  ];

  return (
    <>
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-md focus:left-md focus:z-50 focus:px-md focus:py-sm focus:bg-primary focus:text-on-primary focus:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span className="font-label text-label-lg">Skip to main content</span>
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-outline-subtle">
        <div className="max-w-[1200px] mx-auto px-lg py-sm flex flex-col md:flex-row md:items-center md:justify-between gap-md">
          <Link
            to="/"
            className="inline-flex items-center gap-md min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
          >
            <img
              src="/logo.jpeg"
              alt="Beyond Bits (BNB) — Shape What's Next logo"
              className="h-[48px] md:h-[56px] lg:h-[72px] w-auto object-contain shrink-0"
            />
            <span className="font-label text-body-sm text-on-surface-muted border-l border-outline-subtle pl-md">
              Rajalakshmi Engineering College
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-xs md:gap-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `inline-flex items-center min-h-[44px] px-md text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isActive
                      ? 'border-b-2 border-accent'
                      : 'hover:text-accent border-b-2 border-transparent transition-colors duration-state-change ease-state-change'
                  }`
                }
              >
                <span className="font-label text-label-lg">{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
};
