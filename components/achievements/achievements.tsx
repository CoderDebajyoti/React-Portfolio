"use client";

import { motion } from "framer-motion";
import { Award, Trophy, CheckCircle, Sparkles, Calendar, ExternalLink } from "lucide-react";
import { achievementsData, AchievementItem } from "@/data/achievements";

export function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28 relative bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold tracking-wide uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Honors & Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Achievements &{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Recognition
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Validated milestones across competitive hackathons, algorithm certifications, and technical symposiums.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsData.map((item, index) => {
            const isHackathon = item.category === "Hackathon" || item.category === "Competition";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex flex-col p-6 rounded-3xl bg-slate-50/70 border border-slate-200/80 hover:bg-white hover:shadow-lg hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Top Badge & Date */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      isHackathon
                        ? "bg-purple-50 text-purple-700 border border-purple-100"
                        : "bg-blue-50 text-blue-700 border border-blue-100"
                    }`}
                  >
                    {isHackathon ? (
                      <Trophy className="w-3.5 h-3.5 text-purple-600" />
                    ) : (
                      <Award className="w-3.5 h-3.5 text-blue-600" />
                    )}
                    <span>{item.category}</span>
                  </span>

                  <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>

                {/* Issuer */}
                <p className="text-xs font-semibold text-blue-600 mt-1">
                  {item.issuer}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                  {item.description}
                </p>

                {/* Bottom Highlight pill */}
                {item.highlight && (
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                      <CheckCircle className="w-3.5 h-3.5" />
                      {item.highlight}
                    </span>
                    {item.badge && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
