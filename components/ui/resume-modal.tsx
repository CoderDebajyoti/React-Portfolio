"use client";

import { Download, X, ExternalLink, GraduationCap, Briefcase, Award, CheckCircle2 } from "lucide-react";
import { personalData } from "@/data/personal";
import { skillsData } from "@/data/skills";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-100 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close Resume Preview"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="border-b border-slate-200 pb-5 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                Curriculum Vitae
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                {personalData.name}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{personalData.role}</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${personalData.email}?subject=Resume%20Inquiry%20-%20Debajyoti%20Das`}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Contact via Email
              </a>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="space-y-6 text-sm text-slate-700">
          {/* Summary */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Professional Summary
            </h3>
            <p className="leading-relaxed text-slate-600">
              {personalData.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-blue-600" /> Education
            </h3>
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
              <div className="flex justify-between items-baseline flex-wrap gap-2">
                <h4 className="font-semibold text-slate-900">
                  {personalData.education.degree}
                </h4>
                <span className="text-xs font-medium text-slate-500">
                  {personalData.education.period}
                </span>
              </div>
              <p className="text-xs text-blue-600 font-medium mt-0.5">
                {personalData.education.status}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                {personalData.education.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Technical Competencies */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-blue-600" /> Core Competencies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillsData.slice(0, 4).map((cat) => (
                <div
                  key={cat.title}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50/70"
                >
                  <p className="text-xs font-semibold text-slate-900 mb-1.5">
                    {cat.title}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((s) => (
                      <span
                        key={s.name}
                        className="px-2 py-0.5 text-[11px] font-medium bg-white text-slate-700 rounded-md border border-slate-200/80"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Notice */}
          <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 text-xs text-blue-800 flex items-center justify-between flex-wrap gap-2">
            <span>
              Looking for full resume details or an official PDF transcript?
            </span>
            <a
              href={`mailto:${personalData.email}?subject=Official%20Resume%20Request`}
              className="font-semibold underline hover:text-blue-900 inline-flex items-center gap-1"
            >
              Request via Email <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
