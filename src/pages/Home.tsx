import React from 'react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export const Home: React.FC = () => {
  usePageTitle('Beyond Bits (BNB) — Quantum Computing Club · REC');

  return (
    <>
      {/* Hero Section */}
      <section className="bg-background border-b border-outline-subtle">
        <div className="max-w-[1200px] mx-auto px-lg py-lg md:py-xl lg:py-2xl grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
          {/* Left: Plain Black Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col gap-md bg-background">
            <p className="font-label text-label-sm uppercase text-accent">
              QUANTUM COMPUTING CLUB · REC
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              What happens when we use the principles of quantum mechanics to process information?
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              How do qubits behave, and what can we learn by building and measuring a quantum circuit?
            </p>
            <div className="flex flex-wrap items-center gap-md">
              <Link
                to="/about"
                className="inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded bg-primary text-on-primary border border-primary hover:bg-secondary hover:border-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">About the club</span>
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded bg-background text-on-surface border border-outline hover:bg-surface hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Meet the team</span>
              </Link>
            </div>
          </div>

          {/* Right: Static Quantum Circuit Banner on Black with Faint Dot Grid */}
          <div className="lg:col-span-5">
            <div className="rounded border border-outline-subtle bg-background p-sm">
              <svg
                viewBox="0 24 460 232"
                className="w-full h-auto block"
                role="img"
                aria-label="Static quantum circuit diagram with three qubits initialized to |0⟩, Hadamard (H) gates, CNOT entanglement gates, and measurement icons."
              >
                <defs>
                  <pattern id="hero-dot-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#161C26"></circle>
                  </pattern>
                </defs>
                {/* Pure black background + faint dot grid */}
                <rect x="0" y="24" width="460" height="232" fill="#000000"></rect>
                <rect x="0" y="24" width="460" height="232" fill="url(#hero-dot-grid)"></rect>

                {/* Qubit Wire Labels */}
                <text x="20" y="69" fill="#C9D2E0" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="600">
                  |0⟩
                </text>
                <text x="20" y="145" fill="#C9D2E0" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="600">
                  |0⟩
                </text>
                <text x="20" y="221" fill="#C9D2E0" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="600">
                  |0⟩
                </text>

                {/* Horizontal Qubit Wires */}
                <line x1="56" y1="64" x2="432" y2="64" stroke="#1060CE" strokeWidth="1.5"></line>
                <line x1="56" y1="140" x2="432" y2="140" stroke="#1060CE" strokeWidth="1.5"></line>
                <line x1="56" y1="216" x2="432" y2="216" stroke="#1060CE" strokeWidth="1.5"></line>

                {/* Column 1: Hadamard (H) Gates */}
                <rect x="96" y="44" width="40" height="40" rx="6" fill="#050A14" stroke="#1060CE" strokeWidth="1.5"></rect>
                <text x="116" y="70" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="16" fontWeight="800">
                  H
                </text>

                <rect x="96" y="196" width="40" height="40" rx="6" fill="#050A14" stroke="#1060CE" strokeWidth="1.5"></rect>
                <text x="116" y="222" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="16" fontWeight="800">
                  H
                </text>

                {/* Column 2: CNOT Gate (q0 control -> q1 target) */}
                <line x1="196" y1="64" x2="196" y2="154" stroke="#2391FE" strokeWidth="1.5"></line>
                <circle cx="196" cy="64" r="6" fill="#2391FE"></circle>
                <circle cx="196" cy="140" r="14" fill="#050A14" stroke="#2391FE" strokeWidth="1.5"></circle>
                <line x1="186" y1="140" x2="206" y2="140" stroke="#2391FE" strokeWidth="1.5"></line>
                <line x1="196" y1="130" x2="196" y2="150" stroke="#2391FE" strokeWidth="1.5"></line>

                {/* Column 3: CNOT Gate (q1 control -> q2 target) */}
                <line x1="276" y1="140" x2="276" y2="230" stroke="#2391FE" strokeWidth="1.5"></line>
                <circle cx="276" cy="140" r="6" fill="#2391FE"></circle>
                <circle cx="276" cy="216" r="14" fill="#050A14" stroke="#2391FE" strokeWidth="1.5"></circle>
                <line x1="266" y1="216" x2="286" y2="216" stroke="#2391FE" strokeWidth="1.5"></line>
                <line x1="276" y1="206" x2="276" y2="226" stroke="#2391FE" strokeWidth="1.5"></line>

                {/* Column 4: Measurement Icons */}
                {/* q0 Measurement */}
                <rect x="356" y="44" width="40" height="40" rx="6" fill="#050A14" stroke="#0F56C0" strokeWidth="1.5"></rect>
                <path d="M 366 72 A 10 10 0 0 1 386 72" fill="none" stroke="#FFFFFF" strokeWidth="1.5"></path>
                <line x1="376" y1="72" x2="384" y2="57" stroke="#2391FE" strokeWidth="1.5"></line>

                {/* q1 Measurement */}
                <rect x="356" y="120" width="40" height="40" rx="6" fill="#050A14" stroke="#0F56C0" strokeWidth="1.5"></rect>
                <path d="M 366 148 A 10 10 0 0 1 386 148" fill="none" stroke="#FFFFFF" strokeWidth="1.5"></path>
                <line x1="376" y1="148" x2="384" y2="133" stroke="#2391FE" strokeWidth="1.5"></line>

                {/* q2 Measurement */}
                <rect x="356" y="196" width="40" height="40" rx="6" fill="#050A14" stroke="#0F56C0" strokeWidth="1.5"></rect>
                <path d="M 366 224 A 10 10 0 0 1 386 224" fill="none" stroke="#FFFFFF" strokeWidth="1.5"></path>
                <line x1="376" y1="224" x2="384" y2="209" stroke="#2391FE" strokeWidth="1.5"></line>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome & 3-Step Learning Path Section */}
      <section id="about" className="bg-background border-b border-outline-subtle">
        <div className="max-w-[1200px] mx-auto px-lg py-lg md:py-xl lg:py-2xl grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
          {/* Left: Welcome Copy */}
          <div className="lg:col-span-6 flex flex-col gap-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Welcome to Beyond Bits
            </h2>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              Welcome to Beyond Bits (BNB), the Quantum Computing Club of Rajalakshmi Engineering College. We&apos;re a student-led community where you can explore questions like these through discussion, hands-on experiments, and collaborative projects.
            </p>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              Whether you&apos;re hearing about qubits for the first time or already building quantum circuits, there&apos;s room to ask questions, test ideas, and share what you learn.
            </p>
          </div>

          {/* Right: 3-Step Learning Path */}
          <div className="lg:col-span-6 flex flex-col gap-sm md:gap-[12px]">
            {/* Step 01 */}
            <article className="flex flex-col gap-xs p-md rounded bg-surface border border-outline">
              <header className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                  <span className="font-label text-label-sm">01</span>
                </span>
                <h3 className="font-headline text-title-lg text-accent">Basics</h3>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Start with the basics of qubits, superposition, and entanglement.
                </p>
              </div>
            </article>

            {/* Step 02 */}
            <article className="flex flex-col gap-xs p-md rounded bg-surface border border-outline">
              <header className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                  <span className="font-label text-label-sm">02</span>
                </span>
                <h3 className="font-headline text-title-lg text-accent">Circuits</h3>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Then build simple circuits, run them on simulators, and compare what you predicted with what you observed.
                </p>
              </div>
            </article>

            {/* Step 03 */}
            <article className="flex flex-col gap-xs p-md rounded bg-surface border border-outline">
              <header className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-secondary text-on-secondary tabular-nums">
                  <span className="font-label text-label-sm">03</span>
                </span>
                <h3 className="font-headline text-title-lg text-accent">Algorithms &amp; research</h3>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  As you build confidence, you can explore quantum algorithms and take on research-oriented projects with fellow students.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Explore the Club Section */}
      <section className="bg-background">
        <div className="max-w-[1200px] mx-auto px-lg py-lg md:py-xl lg:py-2xl flex flex-col gap-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Explore the club
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-md">
            {/* Card 1: About Us */}
            <Link
              to="/about"
              className="group flex flex-col justify-start gap-sm min-h-[44px] h-full p-md md:p-[20px] rounded bg-surface border border-outline hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <header className="flex items-center justify-between gap-md">
                <h3 className="font-headline text-title-lg text-accent">About Us</h3>
                <span className="material-symbols-outlined text-title-lg text-accent" aria-hidden="true">arrow_forward</span>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  We founded BNB to give students a place to learn quantum computing together, get guidance as they explore it, and work on projects that put theory into practice.
                </p>
              </div>
            </Link>

            {/* Card 2: Vision & Mission */}
            <Link
              to="/vision-mission"
              className="group flex flex-col justify-start gap-sm min-h-[44px] h-full p-md md:p-[20px] rounded bg-surface border border-outline hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <header className="flex items-center justify-between gap-md">
                <h3 className="font-headline text-title-lg text-accent">Vision &amp; Mission</h3>
                <span className="material-symbols-outlined text-title-lg text-accent" aria-hidden="true">arrow_forward</span>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  To build an active, inclusive and innovation-driven student community that develops Quantum Computing competence, creative problem-solving, teamwork and readiness for future academic and career opportunities.
                </p>
              </div>
            </Link>

            {/* Card 3: Team */}
            <Link
              to="/team"
              className="group flex flex-col justify-start gap-sm min-h-[44px] h-full p-md md:p-[20px] rounded bg-surface border border-outline hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <header className="flex items-center justify-between gap-md">
                <h3 className="font-headline text-title-lg text-accent">Team</h3>
                <span className="material-symbols-outlined text-title-lg text-accent" aria-hidden="true">arrow_forward</span>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Meet the Faculty Coordinators who guide the club and the Student Team who run it.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
