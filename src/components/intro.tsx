"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Award,
  Lightbulb,
  Code2,
  Smartphone,
  Brain,
} from "lucide-react";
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
    <section id="home" className="w-full scroll-mt-24">
      {/* Warm Sandstone Editorial Split Hero Band */}
      <div className="w-full bg-gradient-to-br from-[#D6C8B8] via-[#CFC0AE] to-[#C6B5A0] dark:from-[#261E19] dark:via-[#1F1814] dark:to-[#18120F] pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-8 border-b border-espresso-800/10 dark:border-white/10">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Visual Composition */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[21rem] aspect-[4/4.4] rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl overflow-hidden bg-gradient-to-b from-[#B99F84] via-[#8F7056] to-[#4A382C] dark:from-[#4C3A2E] dark:via-[#362820] dark:to-[#1E1612] shadow-xl border border-white/30 dark:border-white/10 p-6 flex flex-col justify-between text-linen-50">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-linen-100/85">
                <span>{profile.location}</span>
                <span>2022 – 2026</span>
              </div>

              {/* Artistic Monogram & Craft Emblem */}
              <div className="my-auto flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-full border-2 border-linen-100/45 bg-espresso-800/35 backdrop-blur-sm flex items-center justify-center shadow-inner">
                  <span className="font-serif text-4xl font-bold tracking-wider text-linen-50">
                    AH
                  </span>
                </div>
                <p className="mt-5 font-serif text-2xl font-semibold tracking-tight text-linen-50">
                  {profile.name}
                </p>
                <p className="mt-1 text-xs font-mono uppercase tracking-[0.18em] text-linen-200/90">
                  {profile.role}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/20 text-[11px] text-center">
                <div className="flex flex-col items-center gap-1">
                  <Smartphone className="w-3.5 h-3.5 text-linen-100" />
                  <span className="opacity-90">Flutter</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-linen-100" />
                  <span className="opacity-90">MERN</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Brain className="w-3.5 h-3.5 text-linen-100" />
                  <span className="opacity-90">AI / ML</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Framed Editorial Statement (inspired by reference) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-xl rounded-2xl border border-espresso-800/35 dark:border-linen-300/25 p-7 sm:p-10 text-left relative bg-linen-50/20 dark:bg-black/15 backdrop-blur-[2px]">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-espresso-700 dark:text-[#D99B7E] mb-3">
                Portfolio &amp; Engineering Showcase
              </p>

              <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.15] text-espresso-800 dark:text-linen-50">
                A Thoughtful Journey Through{" "}
                <span className="italic text-terracotta-700 dark:text-[#E2A587]">
                  Code &amp; Design
                </span>
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-espresso-700 dark:text-linen-200/85 max-w-lg">
                Building production-scale Flutter apps, real-time MERN web
                platforms, and 93%-accurate machine learning systems—crafted with
                precision and warmth.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  onClick={() => {
                    setActiveSection("Projects");
                    setTimeOfLastClick(Date.now());
                  }}
                  className="group inline-flex items-center gap-2 rounded-full bg-espresso-700 hover:bg-terracotta-600 text-linen-50 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider shadow-sm transition dark:bg-[#C97A57] dark:text-espresso-950 dark:hover:bg-[#DFA083]"
                >
                  <span>Explore Work</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-full border border-espresso-800/30 bg-linen-50/70 hover:bg-linen-50 text-espresso-800 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition dark:border-white/20 dark:bg-white/5 dark:text-linen-100 dark:hover:bg-white/10"
                >
                  View Résumé
                </button>
              </div>
            </div>
          </motion.div>
        </div>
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
                  <h3 className="font-serif text-base font-semibold text-espresso-800 dark:text-linen-100">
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
