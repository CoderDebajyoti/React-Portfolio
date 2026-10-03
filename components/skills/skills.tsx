"use client";

import { motion } from "framer-motion";
import {
  Code,
  Layout,
  Server,
  Brain,
  Database,
  Terminal,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { skillsData, SkillCategory } from "@/data/skills";

const iconMap: Record<string, any> = {
  code: Code,
  layout: Layout,
  server: Server,
  brain: Brain,
  database: Database,
  terminal: Terminal,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold tracking-wide uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Skills &{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Technology Stack
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Organized around real competencies and engineering rigor. Grouped by domain without arbitrary percentage bars.
          </p>
        </div>

        {/* 6 Grid Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category, index) => {
            const Icon = iconMap[category.icon] || Code;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex flex-col p-6 rounded-3xl bg-slate-50/70 border border-slate-200/80 hover:bg-white hover:shadow-lg hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Header */}
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-2xs border border-slate-200/80 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/badge inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-blue-400 hover:text-blue-700 transition-all cursor-default"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span className="text-xs font-semibold text-slate-800 group-hover/badge:text-blue-700">
                        {skill.name}
                      </span>
                      {skill.tag && (
                        <span className="text-[10px] text-slate-400 hidden group-hover/badge:inline-block transition-opacity">
                          • {skill.tag}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Continuous Learning Philosophy Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50/50 to-purple-50/50 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
            <p className="text-xs sm:text-sm font-medium text-slate-700">
              Technology evolves rapidly. My core strength is learning new systems rapidly from first principles and applying them to production code.
            </p>
          </div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider shrink-0 bg-white px-3 py-1 rounded-full border border-blue-200">
            Always Learning
          </span>
        </div>
      </div>
    </section>
  );
}
