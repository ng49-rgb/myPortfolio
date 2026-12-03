"use client";

import { useState } from "react";
import { HeroHeader } from "@/components/hero/HeroHeader";
import { OrbitalCarousel } from "@/components/orbit/OrbitalCarousel";
import { SectionModal } from "@/components/sections/SectionModal";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { type SectionId } from "@/lib/portfolio-data";

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  return (
    <div className="relative min-h-screen w-full bg-warm-100 dark:bg-base-950 text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-x-hidden">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 bg-warm-glow dark:bg-ambient-glow opacity-80" />

      {/* Theme Switcher Button */}
      <ThemeToggle />

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 py-8 sm:px-10 lg:px-16">
        {/* Navigation Bar / Branding Header */}
        <header className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-3 py-4">
          <div className="flex items-center justify-self-center md:justify-self-start gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500 shadow-glow" />
            <span className="font-mono text-xs font-bold tracking-wider text-slate-900 dark:text-slate-100">
              Welcome! Good to see you
            </span>
          </div>

          {/* Top-Center Open to Work Transparent Badge */}
          <div className="order-first md:order-none justify-self-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/40 dark:border-emerald-400/35 bg-transparent backdrop-blur-sm px-4 py-1.5 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-300">
                Open to Work
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-self-end gap-2 font-mono text-xs text-slate-600 dark:text-slate-400 md:pr-12 xl:pr-0 text-right">
            <span>Rohini, Delhi, India</span>
            <span>·</span>
            <span>AI & Full-Stack Developer</span>
          </div>
        </header>

        {/* Hero & Orbital Animation Showcase Grid */}
        <main className="my-auto grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8 py-8">
          {/* Left Column: Hero Content & Command Box */}
          <HeroHeader
            onExploreClick={() => setActiveSection("personal")}
            onResumeClick={() => setActiveSection("resume")}
            onContactClick={() => setActiveSection("contact")}
          />

          {/* Right Column: 3D Orbital Rotating Circle */}
          <div className="flex w-full items-center justify-center lg:justify-end">
            <OrbitalCarousel
              activeSection={activeSection}
              onSelectSection={(id) => setActiveSection(id)}
            />
          </div>
        </main>

        {/* Footer */}
        <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-300/60 dark:border-slate-800/80 py-6 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Naveen Gupta. All rights reserved.</p>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <button
              onClick={() => setActiveSection("personal")}
              className="hover:text-amber-500 transition-colors"
            >
              Personal Info
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveSection("resume")}
              className="hover:text-amber-500 transition-colors"
            >
              Resume
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveSection("skills")}
              className="hover:text-amber-500 transition-colors"
            >
              Skills
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveSection("projects")}
              className="hover:text-amber-500 transition-colors"
            >
              Projects
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveSection("contact")}
              className="hover:text-amber-500 transition-colors"
            >
              Contact
            </button>
          </div>
        </footer>
      </div>

      {/* Section Detail Overlay Modal */}
      <SectionModal
        sectionId={activeSection}
        onClose={() => setActiveSection(null)}
      />
    </div>
  );
}
