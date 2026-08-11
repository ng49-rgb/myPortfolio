"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { TopMetricBar } from "./TopMetricBar";
import { navNodes, type TabId } from "@/lib/nav-config";
import { springSnappy, tabPanelVariants } from "@/lib/motion";

function ModulePlaceholder({ id }: { id: TabId }) {
  const node = navNodes.find((n) => n.id === id)!;
  const Icon = node.icon;

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800/60 bg-base-900/50 backdrop-blur-md p-8 md:p-10 shadow-glass transition-all duration-300">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/60 border border-slate-700/50 text-signal-vector">
            <Icon size={20} strokeWidth={1.75} />
          </div>
          <div>
            <span className="font-mono text-2xs uppercase tracking-widest text-ink-500 font-medium">
              Module {node.index}
            </span>
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-ink-100">
              {node.label}
            </h2>
          </div>
        </div>
        <p className="mt-4 text-xs font-mono text-signal-keyword">
          {node.sublabel}
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-slate-800/40 bg-slate-900/40 p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="h-2 w-2 rounded-full bg-signal-live animate-pulse" />
          <span className="text-xs font-medium text-ink-300">System Ready</span>
        </div>
        <p className="max-w-lg text-xs leading-relaxed text-ink-500">
          Shell verified — this module mounts with its own clean component layout, smooth interactive data visualizers, and responsive state bindings.
        </p>
      </div>
    </div>
  );
}

export function DashboardShell() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-base-950 bg-ambient-glow">
      <Sidebar activeTab={activeTab} onSelect={setActiveTab} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopMetricBar />

        {/* mobile tab strip */}
        <div className="flex md:hidden gap-1.5 overflow-x-auto border-b border-slate-800/60 bg-base-900/80 backdrop-blur-md px-4 py-2.5">
          {navNodes.map((node) => {
            const isActive = node.id === activeTab;
            return (
              <button
                key={node.id}
                onClick={() => setActiveTab(node.id)}
                className="relative shrink-0 rounded-xl px-3.5 py-2 text-xs font-medium tracking-wide transition-colors"
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-active"
                    transition={springSnappy}
                    className="absolute inset-0 rounded-xl bg-slate-800/80 border border-slate-700/50 shadow-glass"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    isActive ? "text-ink-100 font-semibold" : "text-ink-500"
                  }`}
                >
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* main view panel */}
        <main className="min-h-0 flex-1 overflow-y-auto p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabPanelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="h-full min-h-[480px]"
            >
              <ModulePlaceholder id={activeTab} />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
