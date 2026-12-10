"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, ExternalLink } from "lucide-react";
import SectionHeading from "./section-heading";
import { experiencesData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Experience() {
  useSectionInView("Experience", 0.25);

  return (
    <section
      id="experience"
      className="scroll-mt-24 mb-24 w-full max-w-5xl mx-auto px-4 sm:px-8"
    >
      <SectionHeading eyebrow="Career & Education">
        Experience Timeline
      </SectionHeading>

      <div className="relative mx-auto">
        <div
          aria-hidden="true"
          className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#D8C8B6] dark:bg-white/15"
        />

        <div className="space-y-10 md:space-y-12">
          {experiencesData.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={`${item.title}-${item.organization}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="relative flex flex-col md:flex-row md:items-start md:justify-between"
              >
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-1 z-10 w-11 h-11 rounded-full bg-linen-100 dark:bg-espresso-900 border-2 border-terracotta-500/60 dark:border-[#D99B7E]/60 flex items-center justify-center shadow-sm text-terracotta-600 dark:text-[#D99B7E]">
                  {item.type === "work" ? (
                    <Briefcase className="w-5 h-5" />
                  ) : (
                    <GraduationCap className="w-5 h-5" />
                  )}
                </div>

                <div
                  className={`pl-14 md:pl-0 md:w-[calc(50%-2.75rem)] ${
                    isLeft ? "md:order-1" : "md:order-1 md:text-right md:pt-3"
                  }`}
                >
                  {isLeft ? (
                    <TimelineCard item={item} />
                  ) : (
                    <span className="hidden md:inline-block text-xs font-mono font-medium text-espresso-600 dark:text-linen-300/80">
                      {item.date}
                    </span>
                  )}
                </div>

                <div
                  className={`pl-14 md:pl-0 md:w-[calc(50%-2.75rem)] ${
                    isLeft ? "md:order-2 md:pt-3 md:text-left" : "md:order-2"
                  }`}
                >
                  {isLeft ? (
                    <span className="hidden md:inline-block text-xs font-mono font-medium text-espresso-600 dark:text-linen-300/80">
                      {item.date}
                    </span>
                  ) : (
                    <TimelineCard item={item} />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  item,
}: {
  item: (typeof experiencesData)[number];
}) {
  return (
    <div className="rounded-2xl editorialBorder bg-white/80 dark:bg-espresso-900 p-5 sm:p-6 shadow-sm text-left hover:border-terracotta-500/50 transition">
      <h3 className="font-serif text-xl font-semibold text-espresso-800 dark:text-linen-100">
        {item.title}
      </h3>
      <p className="text-sm font-medium text-terracotta-600 dark:text-[#D99B7E] mt-0.5">
        {item.organization}
      </p>

      <p className="md:hidden text-xs font-mono text-espresso-600 dark:text-linen-300/75 mt-1">
        {item.date}
      </p>

      <div className="mt-3 space-y-2 text-sm leading-relaxed text-espresso-600 dark:text-linen-200/80">
        {item.bullets.map((bullet) => (
          <p key={bullet}>{bullet}</p>
        ))}
      </div>

      {item.links && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          {item.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full editorialBorder bg-linen-100 dark:bg-espresso-950 px-3 py-1 text-xs font-medium text-espresso-800 dark:text-linen-100 hover:border-terracotta-500/60 transition"
            >
              <span>{link.label}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
