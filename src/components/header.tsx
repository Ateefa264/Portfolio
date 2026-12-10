"use client";

import React from "react";
import { motion } from "framer-motion";
import { Moon, Sun, FileText } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { links, profile } from "@/lib/data";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useTheme } from "@/context/theme-context";

export default function Header({ onOpenResume }: { onOpenResume: () => void }) {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="z-40 fixed top-0 left-0 right-0 no-print bg-[#D6C8B8]/85 dark:bg-espresso-950/85 backdrop-blur-md border-b border-espresso-800/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left Editorial Brand Mark */}
        <motion.a
          href="#home"
          onClick={() => {
            setActiveSection("Home");
            setTimeOfLastClick(Date.now());
          }}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-espresso-800 dark:text-linen-100 shrink-0"
        >
          {profile.firstName}
          <span className="text-terracotta-600 dark:text-[#D99B7E]">.</span>
        </motion.a>

        {/* Center Editorial Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {links.map((link) => {
            const isActive = activeSection === link.name;
            return (
              <a
                key={link.hash}
                href={link.hash}
                onClick={() => {
                  setActiveSection(link.name);
                  setTimeOfLastClick(Date.now());
                }}
                className={`relative py-1 text-xs font-medium tracking-wide transition ${
                  isActive
                    ? "text-espresso-800 dark:text-white"
                    : "text-espresso-700/80 hover:text-espresso-800 dark:text-linen-300/75 dark:hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeSection"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-terracotta-600 dark:bg-[#D99B7E] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Socials + Résumé + Theme */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden sm:flex w-8 h-8 rounded-full border border-espresso-800/20 dark:border-white/15 items-center justify-center text-espresso-800 dark:text-linen-200 hover:bg-espresso-800 hover:text-linen-50 dark:hover:bg-white/10 transition"
          >
            <FaGithub className="w-3.5 h-3.5" />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden sm:flex w-8 h-8 rounded-full border border-espresso-800/20 dark:border-white/15 items-center justify-center text-espresso-800 dark:text-linen-200 hover:bg-espresso-800 hover:text-linen-50 dark:hover:bg-white/10 transition"
          >
            <FaLinkedinIn className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-full bg-espresso-800 text-linen-50 px-3.5 py-1.5 text-xs font-medium hover:bg-terracotta-600 transition dark:bg-linen-100 dark:text-espresso-950 dark:hover:bg-[#E2C3AD]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Résumé</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={theme === "light" ? "Dark espresso mode" : "Warm linen mode"}
            className="w-8 h-8 rounded-full border border-espresso-800/20 dark:border-white/15 flex items-center justify-center text-espresso-800 dark:text-linen-100 hover:bg-espresso-800/10 dark:hover:bg-white/10 transition"
          >
            {theme === "light" ? (
              <Moon className="w-3.5 h-3.5" />
            ) : (
              <Sun className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Sub-Nav */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden px-3 pb-2 flex items-center justify-center gap-1 overflow-x-auto"
      >
        {links.map((link) => {
          const isActive = activeSection === link.name;
          return (
            <a
              key={link.hash}
              href={link.hash}
              onClick={() => {
                setActiveSection(link.name);
                setTimeOfLastClick(Date.now());
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition ${
                isActive
                  ? "bg-espresso-800 text-linen-50 dark:bg-[#D99B7E] dark:text-espresso-950"
                  : "text-espresso-700 dark:text-linen-300"
              }`}
            >
              {link.name}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
