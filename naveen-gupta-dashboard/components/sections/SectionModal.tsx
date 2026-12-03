"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  User,
  FileText,
  Code2,
  Briefcase,
  Mail,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  CheckCircle2,
  Send,
} from "lucide-react";
import {
  type SectionId,
  orbitSections,
  personalInfoData,
  resumeData,
  skillsData,
  projectsData,
  contactData,
} from "@/lib/portfolio-data";

interface SectionModalProps {
  sectionId: SectionId | null;
  onClose: () => void;
}

export function SectionModal({ sectionId, onClose }: SectionModalProps) {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!sectionId) return null;

  const sectionConfig = orbitSections.find((s) => s.id === sectionId)!;
  const Icon = sectionConfig.icon;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${contactData.email}&su=${subject}&body=${body}`;

    // Open Gmail web compose in a new tab securely
    window.open(gmailUrl, "_blank", "noreferrer");

    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="relative z-10 flex h-full max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900 text-slate-100 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5 bg-slate-900/90 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md"
                style={{ backgroundColor: sectionConfig.color }}
              >
                <Icon size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white tracking-tight">
                  {sectionConfig.title}
                </h2>
                <p className="text-xs text-slate-400 font-normal">
                  {sectionConfig.subtitle}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content Scrollable */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            {/* PERSONAL INFO SECTION */}
            {sectionId === "personal" && (
              <div className="space-y-6">
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-mono mb-2">
                    <MapPin size={14} />
                    <span>{personalInfoData.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{personalInfoData.name}</h3>
                  <p className="text-xs font-medium text-slate-400">{personalInfoData.title}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {personalInfoData.bio}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {personalInfoData.highlights.map((h, i) => (
                    <div key={i} className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                      <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                        {h.label}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-slate-200">{h.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* RESUME SECTION */}
            {sectionId === "resume" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-400">{resumeData.summary}</p>
                  <a
                    href={resumeData.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 transition-colors shrink-0"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>
                </div>

                {/* Education */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-3">
                    Education Timeline
                  </h4>
                  <div className="space-y-3">
                    {resumeData.education.map((edu, i) => (
                      <div key={i} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                        <div className="flex justify-between items-start">
                          <h5 className="text-sm font-bold text-white">{edu.degree}</h5>
                          <span className="text-xs font-mono text-slate-500">{edu.period}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{edu.institution}</p>
                        <p className="text-xs text-slate-300 mt-2">{edu.details}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-3">
                    Training & Certifications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {resumeData.certifications.map((cert, i) => (
                      <div key={i} className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                        <h5 className="text-xs font-bold text-white">{cert.name}</h5>
                        <p className="text-[11px] text-amber-400/90 font-medium mt-0.5">{cert.issuer}</p>
                        {cert.details && (
                          <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{cert.details}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements & Additional Info */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-3">
                    Achievements & Additional Information
                  </h4>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
                    <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-300">
                      {resumeData.achievements.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-x-6 gap-y-1 text-[11px] text-slate-400">
                      <span>
                        <strong className="text-slate-200">Languages:</strong>{" "}
                        {resumeData.additionalInfo.languages}
                      </span>
                      <span>
                        <strong className="text-slate-200">Interests:</strong>{" "}
                        {resumeData.additionalInfo.interests}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SKILLS SECTION */}
            {sectionId === "skills" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skillsData.categories.map((cat, i) => (
                    <div key={i} className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-3">
                        {cat.name}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {cat.skills.map((skill, sj) => (
                          <span
                            key={sj}
                            className="rounded-lg bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 text-xs font-medium text-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROJECTS SECTION */}
            {sectionId === "projects" && (
              <div className="space-y-4">
                {projectsData.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 transition-all hover:border-slate-700"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono text-purple-400">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
                          >
                            <Github size={13} />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 text-[11px] font-semibold text-amber-400 hover:bg-amber-500/20 transition-colors"
                          >
                            <ExternalLink size={13} />
                            <span>{(project as any).liveLabel || "Live Demo"}</span>
                          </a>
                        )}
                      </div>
                    </div>
                    <h4 className="mt-2 text-base font-bold text-white">{project.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="rounded-md bg-slate-900 border border-slate-800 px-2.5 py-1 text-[10px] font-mono text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* CONNECT & CONTACT SECTION */}
            {sectionId === "contact" && (
              <div className="space-y-6">
                {/* Social Quick Links */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={`mailto:${contactData.email}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition-all hover:border-emerald-500/50 hover:bg-slate-900"
                  >
                    <Mail size={18} className="text-emerald-400" />
                    <div className="truncate">
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Email</span>
                      <p className="text-xs font-semibold text-slate-200 truncate">Direct Mail</p>
                    </div>
                  </a>

                  <a
                    href={contactData.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition-all hover:border-emerald-500/50 hover:bg-slate-900"
                  >
                    <Github size={18} className="text-emerald-400" />
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">GitHub</span>
                      <p className="text-xs font-semibold text-slate-200">Repositories</p>
                    </div>
                  </a>

                  <a
                    href={contactData.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition-all hover:border-emerald-500/50 hover:bg-slate-900"
                  >
                    <Linkedin size={18} className="text-emerald-400" />
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">LinkedIn</span>
                      <p className="text-xs font-semibold text-slate-200">Profile</p>
                    </div>
                  </a>
                </div>

                {/* Contact Form */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-4">
                    Send a Message
                  </h4>

                  {formSent ? (
                    <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-400 text-xs font-medium">
                      <CheckCircle2 size={16} />
                      <span>Opening Gmail compose with your message...</span>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                      <textarea
                        required
                        rows={4}
                        placeholder="Write your message..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none resize-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
                      >
                        <Send size={14} />
                        <span>Send Message</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
