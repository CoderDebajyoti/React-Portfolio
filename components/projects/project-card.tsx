"use client";

import Image from "next/image";
import { ExternalLink, ArrowUpRight, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  return (
    <div className="group relative flex flex-col rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 overflow-hidden hover:-translate-y-1">
      {/* Thumbnail Area with Aspect Ratio */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Soft gradient bottom overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Badges atop thumbnail */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-md text-slate-800 shadow-2xs border border-white/80">
            {project.category}
          </span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-2xs">
              <Sparkles className="w-3 h-3" /> Featured
            </span>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col flex-1 p-6 space-y-4">
        {/* Title & Tagline */}
        <div>
          <button
            onClick={() => onOpenDetails(project)}
            className="text-left group/title focus:outline-hidden"
          >
            <h3 className="text-xl font-bold text-slate-900 group-hover/title:text-blue-600 transition-colors flex items-center gap-1.5">
              <span>{project.title}</span>
              <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover/title:opacity-100 group-hover/title:translate-x-0 transition-all text-blue-600" />
            </h3>
          </button>
          <p className="text-xs font-medium text-blue-600 mt-0.5">
            {project.tagline}
          </p>
        </div>

        {/* Short Description */}
        <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        {/* Performance metrics if available */}
        {project.metrics && (
          <div className="flex items-center gap-2 pt-1">
            {project.metrics.slice(0, 2).map((m) => (
              <div
                key={m.label}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-100 text-[11px] font-medium text-slate-600"
              >
                <span className="font-bold text-blue-700">{m.value}</span>{" "}
                <span className="text-slate-400">{m.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Technology Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-slate-100 text-slate-700"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-2 py-0.5 text-[11px] font-semibold text-slate-400">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Card Actions Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={() => onOpenDetails(project)}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-1 cursor-pointer"
          >
            Case Study & Details →
          </button>

          <div className="flex items-center gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label={`View ${project.title} source code on GitHub`}
              title="GitHub Repository"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                aria-label={`View live demo of ${project.title}`}
                title="Live Application"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
