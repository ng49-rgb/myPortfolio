"use client";

import { motion } from "framer-motion";
import { navNodes, contactVectors, type TabId } from "@/lib/nav-config";
import { springSnappy, springSmooth } from "@/lib/motion";

interface SidebarProps {
  activeTab: TabId;
  onSelect: (id: TabId) => void;
}

export function Sidebar({ activeTab, onSelect }: SidebarProps) {
  return (
    <aside
      className="hidden md:flex md:w-[260px] shrink-0 flex-col border-r border-slate-800/60 bg-base-900/60 backdrop-blur-md transition-all duration-300"
      aria-label="Dashboard navigation"
    >
      {/* identity block */}
      <div className="px-6 pt-7 pb-6 border-b border-slate-800/60">
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-2.5 w-2.5 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-live opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-live" />
          </div>
          <span className="font-mono text-2xs uppercase tracking-widest text-ink-500 font-medium">
            Engineer Profile
          </span>
        </div>
        <h1 className="mt-2 text-base font-semibold tracking-tight text-ink-100">
          Naveen Gupta
        </h1>
        <p className="mt-0.5 text-xs text-ink-500 font-normal">
          Rohini, Delhi, India
        </p>
      </div>

      {/* nav nodes */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-1.5">
          {navNodes.map((node) => {
            const isActive = node.id === activeTab;
            const Icon = node.icon;
            return (
              <li key={node.id} className="relative">
                <button
                  onClick={() => onSelect(node.id)}
                  aria-current={isActive ? "page" : undefined}
                  className="group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-colors duration-200"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-marker"
                      transition={springSnappy}
                      className="absolute inset-0 rounded-xl bg-slate-800/80 border border-slate-700/50 shadow-glass"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-3 w-full">
                    <span
                      className={`font-mono text-2xs tabular-nums transition-colors duration-200 ${
                        isActive ? "text-signal-vector font-semibold" : "text-ink-500"
                      }`}
                    >
                      {node.index}
                    </span>
                    <Icon
                      size={17}
                      strokeWidth={1.75}
                      className={`transition-colors duration-200 ${
                        isActive ? "text-signal-vector" : "text-ink-500 group-hover:text-ink-300"
                      }`}
                    />
                    <span className="flex flex-col min-w-0">
                      <span
                        className={`text-xs font-medium tracking-wide transition-colors duration-200 ${
                          isActive ? "text-ink-100" : "text-ink-300 group-hover:text-ink-100"
                        }`}
                      >
                        {node.label}
                      </span>
                      <span className="text-[11px] text-ink-500 truncate font-normal">
                        {node.sublabel}
                      </span>
                    </span>
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={springSnappy}
                      className="relative z-10 ml-auto h-1.5 w-1.5 rounded-full bg-signal-vector shadow-glow"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* contact vectors */}
      <div className="border-t border-slate-800/60 px-5 py-5">
        <p className="mb-3 font-mono text-2xs uppercase tracking-widest text-ink-500 font-medium">
          Contact
        </p>
        <ul className="flex flex-col gap-1">
          {contactVectors.map((c) => {
            const Icon = c.icon;
            return (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-all duration-200 hover:bg-slate-800/50 hover:translate-x-0.5"
                >
                  <Icon size={14} strokeWidth={1.75} className="shrink-0 text-ink-500 transition-colors duration-200 group-hover:text-signal-vector" />
                  <span className="truncate text-xs text-ink-300 transition-colors duration-200 group-hover:text-ink-100">
                    {c.value}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
