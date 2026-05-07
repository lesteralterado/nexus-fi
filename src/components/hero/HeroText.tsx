"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const stats = [
  { value: "$4.2B+", label: "Assets Managed" },
  { value: "98.7%", label: "Uptime SLA" },
  { value: "230+", label: "API Integrations" },
];

export default function HeroText() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-10 max-w-2xl"
    >
      {/* Eyebrow Tag */}
      <motion.div variants={itemVariants} className="mb-6">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/20 text-white font-mono text-xs uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          AI × Finance × Code
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        variants={itemVariants}
        className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
      >
        <span className="block">The Intelligence</span>
        <span className="block gradient-text">Behind Smarter Money.</span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        variants={itemVariants}
        className="text-muted text-lg md:text-xl leading-relaxed mb-8 max-w-xl"
      >
        We build AI-powered financial software that automates capital, scales
        investments, and connects your money to the future.
      </motion.p>

      {/* CTA Row */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
        <button className="group relative px-8 py-4 rounded-xl overflow-hidden">
          <div className="absolute inset-0 bg-white" />
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative flex items-center gap-2 text-void font-semibold">
            Start Free Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
        <button className="group px-8 py-4 rounded-xl border border-white/10 hover:border-white/30 transition-colors flex items-center gap-3">
          <Play className="w-5 h-5 text-white" />
          <span className="text-primary font-medium">Watch Demo</span>
        </button>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="relative pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-white before:shadow-glow"
          >
            <div className="font-display text-2xl md:text-3xl font-bold text-primary">
              {stat.value}
            </div>
            <div className="text-muted text-sm">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
