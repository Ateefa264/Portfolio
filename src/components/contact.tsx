"use client";

import { motion } from "framer-motion";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import SectionHeading from "./section-heading";
import { profile } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Contact() {
  useSectionInView("Contact", 0.35);

  const gmailComposeUrl =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

  return (
    <motion.section
      id="contact"
      className="mb-20 w-full max-w-6xl mx-auto scroll-mt-24 px-4 sm:px-8"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
    >
      <SectionHeading eyebrow="Get In Touch">
        Let&apos;s Stay Connected
      </SectionHeading>

      <div className="rounded-2xl editorialBorder bg-linen-100/90 dark:bg-espresso-900 p-6 sm:p-8 text-left">
        <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr_1fr] gap-6 md:gap-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-terracotta-600 dark:text-[#D99B7E]">
              Email Address
            </p>
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-espresso-800 dark:text-linen-100 hover:text-terracotta-600 dark:hover:text-[#D99B7E] transition break-all"
            >
              <Mail className="w-4 h-4 shrink-0 text-terracotta-600 dark:text-[#D99B7E]" />
              <span>{profile.email}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-60" />
            </a>
          </div>

          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-terracotta-600 dark:text-[#D99B7E]">
              Location
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-espresso-800 dark:text-linen-100">
              <MapPin className="w-4 h-4 shrink-0 text-terracotta-600 dark:text-[#D99B7E]" />
              <span>{profile.location}</span>
            </p>
          </div>

          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-terracotta-600 dark:text-[#D99B7E]">
              Phone Number
            </p>
            <a
              href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
              className="mt-2 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-espresso-800 dark:text-linen-100 hover:text-terracotta-600 dark:hover:text-[#D99B7E] transition"
            >
              <Phone className="w-4 h-4 shrink-0 text-terracotta-600 dark:text-[#D99B7E]" />
              <span>{profile.phone}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#DDD1C2] dark:border-white/10">
          <p className="text-[11px] font-mono uppercase tracking-wider text-espresso-600 dark:text-linen-300/75 mb-3">
            Social Media
          </p>
          <div className="flex items-center gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full editorialBorder bg-linen-50 dark:bg-espresso-950 flex items-center justify-center text-espresso-800 dark:text-linen-100 hover:bg-espresso-800 hover:text-linen-50 transition"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full editorialBorder bg-linen-50 dark:bg-espresso-950 flex items-center justify-center text-espresso-800 dark:text-linen-100 hover:bg-espresso-800 hover:text-linen-50 transition"
            >
              <FaLinkedinIn className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
