"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { orbitSections, type SectionId, type OrbitSection } from "@/lib/portfolio-data";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface OrbitalCarouselProps {
  onSelectSection: (id: SectionId) => void;
  activeSection: SectionId | null;
}

export function OrbitalCarousel({ onSelectSection, activeSection }: OrbitalCarouselProps) {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const animFrameRef = useRef<number | null>(null);

  // Smooth continuous rotation loop
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;

      if (!isPaused) {
        // Smooth rotation (~0.00035 radians per ms)
        setRotationAngle((prev) => (prev + delta * 0.00035) % (2 * Math.PI));
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isPaused]);

  // Responsive radius constants
  const radiusX = 260; // Horizontal radius
  const radiusY = 160; // Vertical ellipse perspective radius

  return (
    <div
      className="relative flex h-[520px] w-full max-w-[620px] items-center justify-center overflow-visible select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle orbital path guide ring */}
      <div className="absolute inset-0 m-auto h-[320px] w-[500px] rounded-[50%] border border-dashed border-slate-700/30 dark:border-slate-800/40 pointer-events-none transform -rotate-12" />

      {/* Orbiting Section Cards */}
      {orbitSections.map((section, index) => {
        const total = orbitSections.length;
        const baseAngle = (index / total) * 2 * Math.PI;
        const currentAngle = baseAngle + rotationAngle;

        // Polar coordinates calculation for 3D perspective
        const x = Math.cos(currentAngle) * radiusX;
        const y = Math.sin(currentAngle) * radiusY;

        // 3D depth parameters (normalized sin component -1 to 1 => 0 to 1)
        const depthFactor = (Math.sin(currentAngle) + 1) / 2; // 0 (back) to 1 (front)
        const scale = 0.78 + depthFactor * 0.26; // Scale from 0.78 to 1.04
        const opacity = 0.45 + depthFactor * 0.55; // Opacity from 0.45 to 1.0
        const zIndex = Math.round(10 + depthFactor * 100);

        const Icon = section.icon;
        const isActive = activeSection === section.id;

        return (
          <motion.div
            key={section.id}
            onClick={() => onSelectSection(section.id)}
            style={{
              transform: `translate3d(${x}px, ${y}px, 0px) scale(${scale})`,
              zIndex,
              opacity,
            }}
            className={`absolute cursor-pointer transition-all duration-300 ease-out`}
          >
            <div
              className={`group relative flex w-[230px] sm:w-[260px] flex-col justify-between rounded-2xl border p-5 backdrop-blur-xl transition-all duration-300 ${
                isActive
                  ? "border-amber-500/80 bg-slate-900/90 text-white shadow-2xl shadow-amber-500/20 scale-105"
                  : "border-slate-800/80 bg-slate-900/80 dark:bg-slate-900/80 text-slate-100 shadow-xl hover:border-amber-500/50 hover:bg-slate-900/95 hover:shadow-2xl hover:-translate-y-1.5"
              }`}
            >
              {/* Card Header Badge */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 text-[11px] font-medium text-amber-400">
                  <Sparkles size={11} />
                  {section.badge}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800/80 text-slate-300 transition-colors group-hover:bg-amber-500 group-hover:text-slate-950">
                  <ArrowUpRight size={14} />
                </span>
              </div>

              {/* Title & Icon */}
              <div className="my-4 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
                  style={{ backgroundColor: section.color }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight text-white group-hover:text-amber-400 transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-normal">
                    {section.subtitle}
                  </p>
                </div>
              </div>

              {/* Description preview */}
              <p className="text-[11px] leading-relaxed text-slate-400 line-clamp-2">
                {section.description}
              </p>

              {/* Hover Indicator */}
              <div className="mt-3 flex items-center gap-1 text-[10px] font-semibold tracking-wide text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>View details</span>
                <ArrowUpRight size={11} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
