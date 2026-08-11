"use client";

import { motion } from "framer-motion";
import { systemMetrics } from "@/lib/nav-config";
import { fadeUpItem, staggerContainer } from "@/lib/motion";

const toneToDotClass: Record<string, string> = {
  live: "bg-signal-live shadow-[0_0_8px_rgba(16,185,129,0.5)]",
  vector: "bg-signal-vector shadow-[0_0_8px_rgba(99,102,241,0.5)]",
  keyword: "bg-signal-keyword shadow-[0_0_8px_rgba(56,189,248,0.5)]",
  fusion: "bg-signal-fusion shadow-[0_0_8px_rgba(168,85,247,0.5)]",
  neutral: "bg-ink-500",
};

export function TopMetricBar() {
  return (
    <motion.div
      variants={staggerContainer(0.06)}
      initial="hidden"
      animate="show"
      className="flex h-14 shrink-0 items-center gap-4 overflow-x-auto border-b border-slate-800/60 bg-base-900/40 backdrop-blur-md px-6 scrollbar-none"
      role="status"
      aria-label="System status"
    >
      {systemMetrics.map((m) => (
        <motion.div
          key={m.id}
          variants={fadeUpItem}
          className="flex shrink-0 items-center gap-2.5 rounded-full bg-slate-800/40 border border-slate-700/40 px-3.5 py-1.5 whitespace-nowrap transition-all duration-200 hover:border-slate-600/50 hover:bg-slate-800/70"
        >
          <span className="relative flex h-2 w-2 items-center justify-center">
            {m.tone === "live" && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-live opacity-50" />
            )}
            <span className={`relative inline-flex h-2 w-2 rounded-full ${toneToDotClass[m.tone]}`} />
          </span>
          <span className="font-mono text-2xs uppercase tracking-wider text-ink-500 font-medium">
            {m.label}
          </span>
          <span className="text-xs text-ink-300 font-medium">{m.value}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}
