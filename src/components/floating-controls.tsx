"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function FloatingControls() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 no-print">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        title="Back to top"
        className="w-10 h-10 rounded-full editorialBorder bg-linen-50/90 backdrop-blur-md shadow-lg flex items-center justify-center text-espresso-800 hover:bg-espresso-800 hover:text-linen-50 transition dark:bg-espresso-900/90 dark:text-linen-100"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </div>
  );
}
