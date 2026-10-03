"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Code2,
  Brain,
  MapPin,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterXIcon,
  InstagramIcon,
} from "@/components/ui/icons";
import { personalData } from "@/data/personal";
import { FloatingCard } from "./floating-card";

interface HeroProps {
  onContactClick?: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    if (onContactClick) {
      onContactClick();
    } else {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex flex-col justify-center"
    >
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-12 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-purple-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-sky-100/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-6 text-left">
            {/* Intro Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2"
            >
              <span className="w-1.5 h-5 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full inline-block" />
              <span className="text-base sm:text-lg font-medium text-slate-700 tracking-tight">
                Hello, I&apos;m
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
                Debajyoti{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Das
                </span>
              </h1>
              <p className="text-xs sm:text-sm font-bold tracking-widest text-slate-500 uppercase pt-1">
                CSE STUDENT &nbsp;|&nbsp; FULL-STACK DEVELOPER &nbsp;|&nbsp; AI ENTHUSIAST
              </p>
            </motion.div>

            {/* Concise Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              I build real-world digital solutions using web technologies,
              artificial intelligence and problem-solving. Passionate about creating
              impactful tech for people and exploring the intersection of AI,
              geospatial systems and full-stack development.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={scrollToProjects}
                className="btn-gradient inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold rounded-2xl cursor-pointer group shadow-lg shadow-blue-500/20"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-2xl shadow-xs transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-slate-600" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Icons Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-3 pt-2"
            >
              <a
                href="https://github.com/CoderDebajyoti"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs hover:bg-slate-800 hover:scale-105 transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>

              <a
                href="https://linkedin.com/in/debajyoti-das"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#0a66c2] text-white flex items-center justify-center shadow-xs hover:bg-[#084d93] hover:scale-105 transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs hover:bg-black hover:scale-105 transition-all"
                aria-label="X (Twitter) Profile"
              >
                <TwitterXIcon className="w-4 h-4" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-xs hover:opacity-90 hover:scale-105 transition-all"
                aria-label="Instagram Profile"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-slate-200/80 max-w-xl"
            >
              {personalData.stats.map((stat) => (
                <div key={stat.label} className="text-left">
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Visual Composition with Photo, Floating Badges, and Organic Blobs */}
          <div className="lg:col-span-6 xl:col-span-5 relative flex items-center justify-center min-h-[460px] sm:min-h-[520px]">
            {/* Organic Background Shape Behind Photo */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
              {/* Blue/Purple organic SVG blob */}
              <svg
                viewBox="0 0 600 600"
                className="w-full max-w-[500px] h-auto drop-shadow-xl opacity-90 transition-all duration-700"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="blobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#c7d2fe" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0.85" />
                  </linearGradient>
                </defs>
                <path
                  d="M440.5,320.5Q423,391,364,435.5Q305,480,242.5,439Q180,398,142,339Q104,280,138.5,217.5Q173,155,236.5,124Q300,93,369,121.5Q438,150,448,225Q458,300,440.5,320.5Z"
                  fill="url(#blobGrad)"
                />
              </svg>

              {/* Orbital curved thin accent lines matching the reference */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 550 550"
                fill="none"
              >
                <circle
                  cx="275"
                  cy="275"
                  r="230"
                  stroke="#93c5fd"
                  strokeWidth="1.2"
                  strokeDasharray="4 8"
                  className="opacity-40"
                />
                <circle
                  cx="275"
                  cy="275"
                  r="190"
                  stroke="#c4b5fd"
                  strokeWidth="1"
                  className="opacity-30"
                />
                <path
                  d="M 120 180 Q 200 80, 380 120"
                  stroke="#60a5fa"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="opacity-40"
                />
                <path
                  d="M 400 400 Q 480 460, 520 380"
                  stroke="#a78bfa"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="opacity-40"
                />
              </svg>
            </div>

            {/* Handwritten Script Callout: "Building Ideas into Impact" */}
            <div className="absolute -top-3 sm:top-2 right-2 sm:right-6 z-30 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, rotate: -6, scale: 0.9 }}
                animate={{ opacity: 1, rotate: -4, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col items-center"
              >
                <span className="font-['Caveat',cursive] text-2xl sm:text-3xl font-bold text-blue-700 tracking-wide leading-tight drop-shadow-xs">
                  Building<br />
                  Ideas into<br />
                  <span className="text-purple-600 underline decoration-wavy decoration-blue-400">
                    Impact
                  </span>
                </span>
                {/* Playful vector arrow */}
                <svg
                  className="w-10 h-8 text-blue-600 mt-1 stroke-current"
                  viewBox="0 0 40 30"
                  fill="none"
                >
                  <path
                    d="M5 5 C 15 15, 25 18, 32 24"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M26 24 L 33 24 L 32 17"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            </div>

            {/* Portrait Image Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative z-10 w-[290px] h-[370px] sm:w-[340px] sm:h-[430px] rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/10 border-4 border-white bg-gradient-to-b from-blue-50/50 to-purple-50/50"
            >
              <Image
                src="/images/hero-portrait.jpg"
                alt="Debajyoti Das"
                fill
                priority
                className="object-cover object-top hover:scale-103 transition-transform duration-500"
                sizes="(max-width: 640px) 290px, 340px"
              />
              {/* Subtle glass reflection highlight */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* 4 Floating Technical Cards (Positioned exactly around the portrait) */}
            {/* Card 1: Top-Left (Full-Stack Development) */}
            <FloatingCard
              icon={Code2}
              title="Full-Stack Development"
              iconBg="bg-blue-50 border border-blue-100"
              iconColor="text-blue-600"
              className="-top-4 -left-4 sm:-left-8"
              delay={0.3}
              yOffset={7}
              duration={4.2}
            />

            {/* Card 2: Mid-Left (Artificial Intelligence) */}
            <FloatingCard
              icon={Brain}
              title="Artificial Intelligence"
              iconBg="bg-purple-50 border border-purple-100"
              iconColor="text-purple-600"
              className="top-[38%] -left-6 sm:-left-12"
              delay={0.5}
              yOffset={9}
              duration={4.8}
            />

            {/* Card 3: Mid-Right (Geospatial Systems) */}
            <FloatingCard
              icon={MapPin}
              title="Geospatial Systems"
              iconBg="bg-teal-50 border border-teal-100"
              iconColor="text-teal-600"
              className="top-[32%] -right-4 sm:-right-8"
              delay={0.4}
              yOffset={8}
              duration={4.5}
            />

            {/* Card 4: Bottom-Right (Problem Solving) */}
            <FloatingCard
              icon={Lightbulb}
              title="Problem Solving"
              iconBg="bg-amber-50 border border-amber-100"
              iconColor="text-amber-500"
              className="bottom-4 -right-4 sm:-right-6"
              delay={0.6}
              yOffset={6}
              duration={3.9}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
