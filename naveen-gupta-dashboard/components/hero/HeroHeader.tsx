"use client";

import { useState } from "react";
import { Sparkles, Copy, Check, ArrowRight, Download, Mail } from "lucide-react";
import { personalInfoData, contactData, resumeData } from "@/lib/portfolio-data";

interface HeroHeaderProps {
  onExploreClick: () => void;
  onContactClick: () => void;
  onResumeClick: () => void;
}

export function HeroHeader({ onExploreClick, onContactClick, onResumeClick }: HeroHeaderProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-start justify-center max-w-xl pr-0 lg:pr-8 py-4">
      {/* Top Announcement Badge */}
      <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 mb-6">
        <Sparkles size={13} className="text-amber-500" />
        <span>{personalInfoData.badgeText}</span>
      </div>

      {/* Main Title */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
        {personalInfoData.name}
      </h1>

      {/* Subtitle */}
      <p className="mt-3 text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-300">
        {personalInfoData.title}
      </p>

      {/* Description */}
      <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-md">
        {personalInfoData.bio}
      </p>

      {/* Status & Email Copy Box */}
      <div className="mt-7 flex w-full max-w-md items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 shadow-xl">
        <div className="flex items-center gap-2.5 font-mono text-xs text-slate-300 overflow-x-auto scrollbar-none pr-2">
          <span className="text-amber-400">$</span>
          <span className="text-slate-200 font-medium">Learning, Building & Scaling</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400 font-semibold border border-emerald-500/20 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open to Work
          </span>
        </div>
        <button
          onClick={handleCopyEmail}
          className="flex h-8 items-center gap-1.5 rounded-lg bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-all hover:bg-slate-700 hover:text-white shrink-0"
          title="Copy email address"
        >
          {copied ? (
            <>
              <Check size={13} className="text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy Email</span>
            </>
          )}
        </button>
      </div>

      {/* Action CTA Buttons */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          onClick={onExploreClick}
          className="flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-5 py-3 text-xs font-semibold text-white dark:text-slate-900 shadow-lg transition-all hover:scale-[1.02] hover:bg-slate-800 dark:hover:bg-slate-100"
        >
          <span>Explore Sections</span>
          <ArrowRight size={14} />
        </button>

        <a
          href={resumeData.downloadUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 px-5 py-3 text-xs font-semibold text-slate-800 dark:text-slate-200 backdrop-blur-md transition-all hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Download size={14} />
          <span>Download Resume</span>
        </a>

        <button
          onClick={onContactClick}
          className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 px-5 py-3 text-xs font-semibold text-slate-800 dark:text-slate-200 backdrop-blur-md transition-all hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Mail size={14} />
          <span>Contact</span>
        </button>
      </div>
    </div>
  );
}
