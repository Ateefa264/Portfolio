"use client";

import React, { useState } from "react";
import Header from "./header";
import Intro from "./intro";
import About from "./about";
import Projects from "./projects";
import Skills from "./skills";
import Experience from "./experience";
import Contact from "./contact";
import ResumeModal from "./resume-modal";
import FloatingControls from "./floating-controls";

export default function PortfolioClient() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <Header onOpenResume={() => setResumeOpen(true)} />
      <main className="flex flex-col items-center w-full">
        <Intro onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <FloatingControls />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
