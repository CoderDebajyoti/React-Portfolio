"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FloatingCardProps {
  icon: LucideIcon;
  title: string;
  iconBg: string;
  iconColor: string;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
}

export function FloatingCard({
  icon: Icon,
  title,
  iconBg,
  iconColor,
  className = "",
  delay = 0,
  yOffset = 8,
  duration = 4,
}: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 15 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -yOffset, 0],
      }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay },
        y: {
          duration: duration,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay,
        },
      }}
      className={`absolute z-20 flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-md border border-white/80 shadow-[0_12px_30px_-8px_rgba(15,23,42,0.12),0_4px_12px_-4px_rgba(15,23,42,0.06)] hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-default ${className}`}
    >
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${iconBg}`}
      >
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <div className="text-left">
        <span className="block text-xs sm:text-sm font-bold text-slate-800 tracking-tight leading-tight whitespace-nowrap">
          {title}
        </span>
      </div>
    </motion.div>
  );
}
