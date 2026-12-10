"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Award, Lightbulb } from "lucide-react";
import { profile } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";

const valuePillars = [
  {
    icon: Compass,
    title: "Clean Architecture",
    desc: "Reusable Flutter widgets, Provider state & MVVM patterns.",
  },
  {
    icon: Award,
    title: "Production Quality",
    desc: "Shipped apps on Google Play & scalable MERN platforms.",
  },
  {
    icon: Lightbulb,
    title: "Applied AI & ML",
    desc: "93% accuracy MobileNetV2 & automated ML pipelines.",
  },
];

export default function Intro({ onOpenResume }: { onOpenResume: () => void }) {
  useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section id="home" className="w-full scroll-mt-28 min-h-screen flex flex-col">
      <div className="w-full flex-1 bg-gradient-to-b from-[#D6C8B8] via-[#CFC0AE] to-[#C8B6A3] dark:from-[#261E19] dark:via-[#1F1814] dark:to-[#18120F] flex items-center justify-center px-4 sm:px-8 pt-24 sm:pt-28 pb-12 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[40rem] rounded-[1.6rem] border border-espresso-800/45 dark:border-linen-200/30 px-6 py-10 sm:px-12 sm:py-14 text-center"
        >
          <h1 className="font-serif text-[2.15rem] sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.18] tracking-tight text-espresso-800 dark:text-linen-50">
           Ateefa Hafeez
            <br />
            Software Engineer
          </h1>

          <p className="mt-5 mx-auto max-w-md text-sm sm:text-[15px] leading-relaxed text-espresso-700/90 dark:text-linen-200/80">
            I build production-scale Flutter apps, real-time MERN platforms, and machine learning systems, crafted with precision and creativity.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              onClick={() => {
                setActiveSection("Projects");
                setTimeOfLastClick(Date.now());
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#5C4638] hover:bg-[#4A382C] text-white px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] transition dark:bg-[#E8D5C4] dark:text-[#3B2E26] dark:hover:bg-[#F3E6DA]"
            >
              Explore Work
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.25} />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center rounded-full bg-[#F7F3EE] border border-[#E4DCD3] hover:bg-white text-[#5C4638] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] transition dark:bg-transparent dark:border-linen-200/25 dark:text-linen-100 dark:hover:bg-white/10"
            >
              View Résumé
            </button>
          </div>
        </motion.div>
      </div>

      {/* 3-Column Value Pillars Strip */}
      <div className="mx-auto max-w-5xl px-4 sm:px-8 py-12 border-b border-[#E4D9CB] dark:border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {valuePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-4 text-left"
              >
                <div className="w-11 h-11 rounded-full bg-linen-200 dark:bg-espresso-900 border border-[#D8C8B6] dark:border-white/10 flex items-center justify-center text-terracotta-600 dark:text-[#D99B7E] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-terracotta-600 dark:text-[#E2A587]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-espresso-600 dark:text-linen-300/75">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
