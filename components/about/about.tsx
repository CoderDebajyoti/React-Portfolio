"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Compass,
  CheckCircle,
  Lightbulb,
} from "lucide-react";
import { personalData } from "@/data/personal";

export function About() {
  const pillars = [
    {
      icon: Terminal,
      title: "Full-Stack Craftsmanship",
      desc: "Architecting modular, type-safe web applications with Next.js, React, and Python FastAPI backend services.",
      color: "text-blue-600",
      bg: "bg-blue-50 border-blue-100",
    },
    {
      icon: Cpu,
      title: "Generative AI & Multimodal",
      desc: "Creating practical AI interfaces, RAG vector retrieval pipelines, and conversational voice experiences.",
      color: "text-purple-600",
      bg: "bg-purple-50 border-purple-100",
    },
    {
      icon: Compass,
      title: "Geospatial & 3D GIS",
      desc: "Exploring interactive digital cartography, Cesium 3D terrain modeling, and spatial analytics engines.",
      color: "text-teal-600",
      bg: "bg-teal-50 border-teal-100",
    },
    {
      icon: Lightbulb,
      title: "Algorithmic Problem Solving",
      desc: "Rigorous focus on high-efficiency data structures, clean code principles, and real-time execution speeds.",
      color: "text-amber-500",
      bg: "bg-amber-50 border-amber-100",
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden bg-white">
      {/* Decorative accent divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold tracking-wide uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Engineering software with <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              clarity, purpose & curiosity
            </span>
          </h2>
        </div>

        {/* Editorial Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Narrative Story & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="prose prose-slate max-w-none text-slate-600 text-base sm:text-lg leading-relaxed space-y-4">
              <p>
                I am a Computer Science and Engineering undergraduate passionate
                about turning complex technical challenges into elegant, human-centric
                software. My work spans the entire lifecycle of software creation—from
                crafting responsive, accessible user interfaces to structuring scalable
                backend microservices and integrating machine intelligence.
              </p>
              <p>
                Rather than treating AI as an isolated research silo, I focus on
                how modern models (LLMs, Computer Vision, and Speech synthesis) can be
                embedded into real workflows to solve actual human problems—such as
                democratizing identity verification or building voice-first interfaces
                for rural livelihood guidance.
              </p>
            </div>

            {/* Development Philosophy Card */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                Development Philosophy
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                  <span>Architecture first: modular, predictable, and maintainable.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                  <span>User empathy: smooth micro-interactions & accessible UI.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                  <span>Iterative velocity: rapid prototypes backed by clean testing.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                  <span>Continuous curiosity: keeping up with AI research & frameworks.</span>
                </div>
              </div>
            </div>

            {/* Academic Background Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50/70 via-indigo-50/40 to-white border border-blue-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white shadow-xs border border-blue-200/80 flex items-center justify-center text-blue-600 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Academic Journey
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900">
                    {personalData.education.degree}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {personalData.education.institution} • {personalData.education.period}
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-2xs">
                {personalData.education.status}
              </span>
            </div>
          </div>

          {/* Right Column: 4 Technical Pillars & Quick Info */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
              Core Technical Pillars
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${item.bg}`}
                      >
                        <Icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Status Card */}
            <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs uppercase font-bold tracking-wider text-slate-300">
                  Current Status
                </span>
              </div>
              <p className="text-sm font-medium text-slate-200">
                Open to Software Engineering internships, full-stack roles, and AI research collaborations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
