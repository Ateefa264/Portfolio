"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, MapPin, Quote } from "lucide-react";
import { profile, softSkillsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function About() {
  useSectionInView("About", 0.35);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <motion.section
      id="about"
      className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-20 sm:py-24 scroll-mt-20"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Bio Column */}
        <div className="lg:col-span-7 text-left">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-terracotta-600 dark:text-[#D99B7E] mb-2">
            Let Me Introduce
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-espresso-800 dark:text-linen-100">
            I&apos;m {profile.name}
            <br />
            {profile.role} From {profile.location}
          </h2>

          <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-espresso-600 dark:text-linen-200/80">
            <p>
              I am a{" "}
              <span className="font-semibold text-espresso-800 dark:text-white">
                Computer Science graduate from FAST(NUCES) - Lahore (2022–2026)
              </span>
              , passionate about engineering mobile and web applications that
              feel intuitive, fast, and thoughtfully crafted.
            </p>
            <p>
              My hands-on work spans production Flutter sports booking flows at{" "}
              <span className="font-medium text-espresso-800 dark:text-linen-100">
                Telerelations (poncho.pk)
              </span>
              , a 30+ screen cricket coaching app at{" "}
              <span className="font-medium text-espresso-800 dark:text-linen-100">
                Khiladi
              </span>
              , native Kotlin Android apps at{" "}
              <span className="font-medium text-espresso-800 dark:text-linen-100">
                Analyzinn Solutions
              </span>
              , real-time MERN marketplaces (
              <span className="font-medium text-espresso-800 dark:text-linen-100">
                QuickFix
              </span>
              ), and a 93%-accurate MobileNetV2 dermatology FYP (
              <span className="font-medium text-espresso-800 dark:text-linen-100">
                DiagnoSkin
              </span>
              ).
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {softSkillsData.map((skill) => (
              <span
                key={skill}
                className="rounded-full editorialBorder bg-linen-100 dark:bg-espresso-900 px-3.5 py-1 text-xs font-medium text-espresso-700 dark:text-linen-200"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-7">
            <a
              href="#contact"
              onClick={() => {
                setActiveSection("Contact");
                setTimeOfLastClick(Date.now());
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-espresso-700 hover:bg-terracotta-600 text-linen-50 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider transition dark:bg-[#C97A57] dark:text-espresso-950 dark:hover:bg-[#DFA083]"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
            </a>
          </div>
        </div>

        {/* Right Organic Framed Card + Floating Quote Card */}
        <div className="lg:col-span-5 relative pb-6 sm:pb-24">
          <div className="rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl bg-gradient-to-br from-[#D6C8B8] via-[#CBB8A3] to-[#B09274] dark:from-[#332720] dark:via-[#281E18] dark:to-[#1C1410] p-7 sm:p-8 sm:pb-12 shadow-lg editorialBorder text-left">
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-linen-50/85 dark:bg-black/30 px-3 py-1 text-[11px] font-medium text-espresso-800 dark:text-linen-100">
                <GraduationCap className="w-3.5 h-3.5 text-terracotta-600 dark:text-[#D99B7E]" />
                {profile.education.institution}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-linen-50/85 dark:bg-black/30 px-3 py-1 text-[11px] font-medium text-espresso-800 dark:text-linen-100">
                <MapPin className="w-3.5 h-3.5 text-terracotta-600 dark:text-[#D99B7E]" />
                {profile.location}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {[
                { stat: "poncho.pk", label: "Production Flutter App" },
                { stat: "30+ Screens", label: "Khiladi Cricket App" },
                { stat: "93% Acc", label: "DiagnoSkin CNN FYP" },
                { stat: "+40% Lift", label: "QuickFix Socket.io" },
              ].map((item) => (
                <div
                  key={item.stat}
                  className="rounded-xl bg-linen-50/80 dark:bg-espresso-950/60 p-4 border border-white/40 dark:border-white/10"
                >
                  <p className="font-serif text-lg font-bold text-espresso-800 dark:text-linen-100">
                    {item.stat}
                  </p>
                  <p className="text-[11px] text-espresso-600 dark:text-linen-300/80 mt-0.5">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Overlapping Editorial Quote Card */}
          <div className="sm:absolute sm:bottom-0 sm:-left-6 mt-4 sm:mt-0 max-w-xs rounded-2xl bg-linen-50 dark:bg-espresso-900 editorialBorder p-4 shadow-xl text-left">
            <Quote className="w-5 h-5 text-terracotta-600 dark:text-[#D99B7E] mb-1.5" />
            <p className="font-serif text-sm italic text-espresso-800 dark:text-linen-100 leading-snug">
              &ldquo;Crafting reliable software where clean architecture meets
              warm, human-centered design.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
