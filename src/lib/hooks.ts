"use client";

import { useEffect } from "react";
import { useActiveSectionContext, SectionName } from "@/context/active-section-context";

export function useSectionInView(sectionName: SectionName, threshold = 0.45) {
  const { setActiveSection, timeOfLastClick } = useActiveSectionContext();

  useEffect(() => {
    const id = sectionName.toLowerCase();
    const element = document.getElementById(id);
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && Date.now() - timeOfLastClick > 900) {
            setActiveSection(sectionName);
          }
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [sectionName, setActiveSection, timeOfLastClick, threshold]);
}
