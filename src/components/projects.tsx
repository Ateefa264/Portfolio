"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  ArrowUpRight,
  Images,
  ExternalLink,
} from "lucide-react";
import SectionHeading from "./section-heading";
import ProjectGallery from "./project-gallery";
import { projectsData, ProjectItem, GalleryKey } from "@/lib/data";
import { TechIcon } from "@/lib/tech-icons";
import { useSectionInView } from "@/lib/hooks";

export default function Projects() {
  useSectionInView("Projects", 0.2);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeGallery, setActiveGallery] = useState<GalleryKey>("khiladi");

  const jumpToGallery = (key: GalleryKey) => {
    setActiveGallery(key);
    const el = document.getElementById("project-gallery");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="projects"
      className="w-full max-w-6xl mx-auto scroll-mt-24 mb-24 px-4 sm:px-8"
    >
      <SectionHeading eyebrow="Selected Work">
        Projects &amp; Galleries
      </SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projectsData.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="group rounded-2xl editorialBorder bg-white/85 dark:bg-espresso-900 p-6 shadow-sm hover:-translate-y-1 hover:border-terracotta-500/50 transition flex flex-col justify-between text-left"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center rounded-full bg-linen-200 dark:bg-espresso-800 px-3 py-1 text-[11px] font-mono font-medium text-terracotta-700 dark:text-[#E2A587]">
                  {project.badge}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="p-1.5 rounded-full hover:bg-linen-200 dark:hover:bg-espresso-800 text-espresso-600 dark:text-linen-300 transition"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center gap-3">
                {project.id === "diagnoskin" && (
                  <img
                    src="/projects/diagnoskin/app-icon.png"
                    alt="DiagnoSkin icon"
                    className="w-10 h-10 rounded-xl editorialBorder bg-white p-0.5 shrink-0"
                  />
                )}
                <div>
                  <h3 className="font-serif text-xl font-semibold text-espresso-800 dark:text-linen-100">
                    {project.title}
                  </h3>
                  <p className="text-xs text-espresso-600 dark:text-linen-300/75">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-espresso-600 dark:text-linen-200/80">
                {project.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    title={tag}
                    className="inline-flex items-center gap-1.5 rounded-lg editorialBorder bg-linen-50 dark:bg-espresso-950 px-2.5 py-1 text-[11px] font-medium text-espresso-700 dark:text-linen-200"
                  >
                    <TechIcon name={tag} className="w-3.5 h-3.5" />
                    <span>{tag}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E4D9CB] dark:border-white/10 flex flex-wrap items-center gap-2">
              {project.galleryKey ? (
                <button
                  type="button"
                  onClick={() => jumpToGallery(project.galleryKey!)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-espresso-700 hover:bg-terracotta-600 text-linen-50 px-3.5 py-1.5 text-xs font-semibold transition dark:bg-[#C97A57] dark:text-espresso-950 dark:hover:bg-[#DFA083]"
                >
                  <Images className="w-3.5 h-3.5" />
                  <span>Open Gallery</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-espresso-700 hover:bg-terracotta-600 text-linen-50 px-3.5 py-1.5 text-xs font-semibold transition dark:bg-[#C97A57] dark:text-espresso-950 dark:hover:bg-[#DFA083]"
                >
                  <span>View Details</span>
                </button>
              )}

              {project.links?.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full editorialBorder bg-linen-100 dark:bg-espresso-950 px-3 py-1.5 text-xs font-medium text-espresso-800 dark:text-linen-100 hover:border-terracotta-500/60 transition"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      <ProjectGallery
        activeTab={activeGallery}
        onTabChange={setActiveGallery}
      />

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} project details`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="w-full max-w-xl rounded-2xl editorialBorder bg-linen-50 dark:bg-espresso-900 p-6 shadow-2xl text-left"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-espresso-800 dark:text-linen-100">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-espresso-600 dark:text-linen-300/75">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-full hover:bg-linen-200 dark:hover:bg-espresso-800 text-espresso-600 dark:text-linen-300 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProject.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-linen-200 text-terracotta-700 dark:bg-espresso-800 dark:text-[#E2A587]"
                  >
                    {metric}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-3">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-espresso-700 dark:text-linen-200"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-1 shrink-0 text-terracotta-600 dark:text-[#D99B7E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-[#E4D9CB] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium editorialBorder bg-white dark:bg-espresso-950 text-espresso-800 dark:text-linen-100"
                    >
                      <TechIcon name={tag} className="w-3.5 h-3.5" />
                      {tag}
                    </span>
                  ))}
                </div>

                {selectedProject.galleryKey && (
                  <button
                    type="button"
                    onClick={() => {
                      const key = selectedProject.galleryKey!;
                      setSelectedProject(null);
                      jumpToGallery(key);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-espresso-700 hover:bg-terracotta-600 text-linen-50 px-4 py-2 text-xs font-semibold transition dark:bg-[#C97A57] dark:text-espresso-950"
                  >
                    <Images className="w-3.5 h-3.5" />
                    <span>Open Gallery</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
