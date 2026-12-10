"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Smartphone, Layers, Brain, Palette } from "lucide-react";
import SectionHeading from "./section-heading";
import { skillsData, SkillCategory } from "@/lib/data";
import { TechIcon } from "@/lib/tech-icons";
import { useSectionInView } from "@/lib/hooks";

const SERVICES = [
  {
    icon: Smartphone,
    title: "Flutter & Android",
    desc: "Cross-platform Dart/Flutter & native Kotlin apps with Provider & MVVM.",
  },
  {
    icon: Layers,
    title: "Full-Stack MERN",
    desc: "Scalable Node.js, Express, MongoDB & React platforms with Socket.io.",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    desc: "CNN image classifiers (MobileNetV2) and Scikit-learn predictive models.",
  },
  {
    icon: Palette,
    title: "UI/UX & Figma",
    desc: "Thoughtful prototypes, responsive layouts, and multi-language interfaces.",
  },
];

const CATEGORIES: { key: SkillCategory; label: string }[] = [
  { key: "all", label: "All Skills" },
  { key: "mobile", label: "Mobile & UI" },
  { key: "web", label: "Full-Stack & DB" },
  { key: "ml", label: "AI / ML & Core" },
  { key: "tools", label: "Tools & Workflow" },
];

export default function Skills() {
  useSectionInView("Skills", 0.3);
  const [category, setCategory] = useState<SkillCategory>("all");

  const filtered =
    category === "all"
      ? skillsData
      : skillsData.filter((s) => s.category === category);

  return (
    <section
      id="skills"
      className="w-full max-w-6xl mx-auto mb-24 scroll-mt-24 px-4 sm:px-8"
    >
      {/* Warm Oatmeal Framed Services & Expertise Panel (inspired by reference) */}
      <div className="rounded-3xl bg-linen-200 dark:bg-espresso-900 editorialBorder p-7 sm:p-12 shadow-sm">
        <SectionHeading eyebrow="Services Offered">
          What I Bring To The Table
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="rounded-2xl bg-linen-50/90 dark:bg-espresso-950/70 editorialBorder p-5 text-left hover:-translate-y-0.5 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-linen-200 dark:bg-espresso-800 flex items-center justify-center text-terracotta-600 dark:text-[#D99B7E] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-espresso-800 dark:text-linen-100">
                  {svc.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-espresso-600 dark:text-linen-300/75">
                  {svc.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Filterable Technical Skills Chips */}
        <div className="pt-8 border-t border-[#DDD1C2] dark:border-white/10 text-center">
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {CATEGORIES.map((cat) => {
              const isActive = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setCategory(cat.key)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "bg-espresso-800 text-linen-50 dark:bg-[#C97A57] dark:text-espresso-950"
                      : "editorialBorder bg-linen-50 text-espresso-700 hover:border-terracotta-500/50 dark:bg-espresso-950 dark:text-linen-200"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <ul className="flex flex-wrap justify-center gap-2.5 text-sm text-espresso-800 dark:text-linen-100">
            {filtered.map((skill, index) => (
              <motion.li
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.22,
                  delay: Math.min(index * 0.015, 0.25),
                }}
                className="editorialBorder bg-linen-50 dark:bg-espresso-950 rounded-xl px-3.5 py-2 flex items-center gap-2 shadow-sm hover:border-terracotta-500/60 transition"
              >
                <TechIcon name={skill.name} className="w-4 h-4 shrink-0" />
                <span className="text-xs sm:text-sm font-medium">
                  {skill.name}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
