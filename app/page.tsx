"use client";

import { useState } from "react";
import { Navbar } from "@/components/navigation/navbar";
import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Projects } from "@/components/projects/projects";
import { Skills } from "@/components/skills/skills";
import { Experience } from "@/components/experience/experience";
import { Achievements } from "@/components/achievements/achievements";
import { Contact } from "@/components/contact/contact";
import { Footer } from "@/components/footer/footer";
import { ResumeModal } from "@/components/ui/resume-modal";

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#fafafc] text-slate-900 selection:bg-blue-600 selection:text-white flex flex-col">
      {/* Navigation */}
      <Navbar onResumeClick={() => setResumeOpen(true)} />

      {/* Main Sections */}
      <Hero onContactClick={() => {
        const el = document.getElementById("contact");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }} />

      <About />

      <Projects />

      <Skills />

      <Experience />

      <Achievements />

      <Contact />

      <Footer />

      {/* Interactive Resume Preview Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </main>
  );
}
