import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile, links } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-linen-200 dark:bg-espresso-900 border-t border-[#DDD1C2] dark:border-white/10 text-espresso-700 dark:text-linen-200/80 no-print">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
        <div>
          <p className="font-serif text-2xl font-bold text-espresso-800 dark:text-linen-50">
            {profile.firstName}
            <span className="text-terracotta-600 dark:text-[#D99B7E]">.</span>
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-espresso-600 dark:text-linen-300/75">
            {profile.role} based in {profile.location}. Crafting Flutter apps,
            MERN platforms, and applied ML systems.
          </p>
        </div>

        <div>
          <p className="text-xs font-mono uppercase tracking-wider font-semibold text-espresso-800 dark:text-linen-100 mb-3">
            Navigation
          </p>
          <ul className="space-y-1.5 text-xs">
            {links.map((l) => (
              <li key={l.hash}>
                <a
                  href={l.hash}
                  className="hover:text-terracotta-600 dark:hover:text-[#D99B7E] transition"
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-mono uppercase tracking-wider font-semibold text-espresso-800 dark:text-linen-100 mb-3">
            Featured Work
          </p>
          <ul className="space-y-1.5 text-xs">
            <li>
              <a href="#project-gallery" className="hover:text-terracotta-600 transition">
                Khiladi Cricket App
              </a>
            </li>
            <li>
              <a href="#project-gallery" className="hover:text-terracotta-600 transition">
                poncho.pk (Google Play)
              </a>
            </li>
            <li>
              <a href="#project-gallery" className="hover:text-terracotta-600 transition">
                DiagnoSkin AI (4 APKs)
              </a>
            </li>
            <li>
              <a href="#project-gallery" className="hover:text-terracotta-600 transition">
                QuickFix MERN Platform
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-mono uppercase tracking-wider font-semibold text-espresso-800 dark:text-linen-100 mb-3">
            Connect
          </p>
          <p className="text-xs">{profile.email}</p>
          <p className="text-xs mt-1">{profile.phone}</p>
          <div className="mt-3 flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-full editorialBorder bg-linen-50 dark:bg-espresso-950 flex items-center justify-center hover:bg-espresso-800 hover:text-linen-50 transition"
            >
              <FaGithub className="w-3.5 h-3.5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full editorialBorder bg-linen-50 dark:bg-espresso-950 flex items-center justify-center hover:bg-espresso-800 hover:text-linen-50 transition"
            >
              <FaLinkedinIn className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#DDD1C2] dark:border-white/10 py-4 px-4 text-center text-[11px] text-espresso-600 dark:text-linen-300/70">
        &copy; {new Date().getFullYear()} {profile.name}. All rights reserved. •
        Built with Next.js, TypeScript &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
