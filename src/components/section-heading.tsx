import React from "react";

export default function SectionHeading({
  children,
  eyebrow,
  align = "center",
}: {
  children: React.ReactNode;
  eyebrow?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`mb-10 ${
        align === "left" ? "text-left" : "text-center"
      }`}
    >
      {eyebrow && (
        <p className="mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-terracotta-600 dark:text-[#D99B7E]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-espresso-800 dark:text-linen-100">
        {children}
      </h2>
    </div>
  );
}
