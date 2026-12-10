"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Printer, ExternalLink } from "lucide-react";
import {
  profile,
  experiencesData,
  projectsData,
  skillsData,
  softSkillsData,
} from "@/lib/data";

export default function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-linen-50 text-espresso-800 shadow-2xl editorialBorder p-6 sm:p-10 text-left"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#DDD1C2] no-print">
              <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600">
                Curriculum Vitae — {profile.name}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-espresso-800 text-linen-50 text-xs font-medium hover:bg-terracotta-600 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close résumé"
                  className="p-1.5 rounded-full hover:bg-linen-200 text-espresso-700 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="text-center border-b border-gray-300 pb-4">
              <h2 className="font-serif text-2xl font-bold tracking-wide uppercase">
                {profile.name}
              </h2>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-espresso-700">
                <span>{profile.phone}</span>
                <span>{profile.email}</span>
                <span>{profile.location}</span>
              </div>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-terracotta-600">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {profile.linkedin}
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {profile.github}
                </a>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1">
                Education
              </h3>
              <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm">
                <p>
                  <span className="font-semibold">
                    {profile.education.degree}
                  </span>
                  , {profile.education.institution}
                </p>
                <span className="text-espresso-600">
                  {profile.education.period}
                </span>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1">
                Experience
              </h3>
              <div className="mt-3 space-y-4">
                {experiencesData
                  .filter((e) => e.type === "work")
                  .map((exp) => (
                    <div key={exp.title + exp.organization}>
                      <div className="flex flex-wrap justify-between gap-2 text-sm">
                        <p>
                          <span className="font-semibold">{exp.title}</span>{" "}
                          <span className="italic">({exp.organization})</span>
                        </p>
                        <span className="text-espresso-600 text-xs sm:text-sm">
                          {exp.date}
                        </span>
                      </div>
                      <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs sm:text-sm text-espresso-700">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                        {exp.links?.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-terracotta-600 hover:underline"
                            >
                              {link.label}: {link.url}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1">
                Projects
              </h3>
              <div className="mt-3 space-y-4">
                {projectsData.map((proj) => (
                  <div key={proj.id}>
                    <p className="text-sm">
                      <span className="font-semibold">
                        {proj.title} – {proj.subtitle}
                      </span>{" "}
                      <span className="italic text-espresso-600">
                        ({proj.tags.join(", ")})
                      </span>
                    </p>
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs sm:text-sm text-espresso-700">
                      {proj.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1">
                Skills
              </h3>
              <div className="mt-2 space-y-1.5 text-xs sm:text-sm text-espresso-700">
                <p>
                  <span className="font-semibold text-espresso-800">
                    Technical Skills:{" "}
                  </span>
                  {skillsData.map((s) => s.name).join(", ")}
                </p>
                <p>
                  <span className="font-semibold text-espresso-800">
                    Soft Skills:{" "}
                  </span>
                  {softSkillsData.join(", ")}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
