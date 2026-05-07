"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const FeatureCanvas1 = dynamic(
  () => import("./FeatureCanvas1"),
  { ssr: false }
);

const FeatureCanvas2 = dynamic(
  () => import("./FeatureCanvas2"),
  { ssr: false }
);

const FeatureCanvas3 = dynamic(
  () => import("./FeatureCanvas3"),
  { ssr: false }
);

interface FeaturePanelProps {
  title: string;
  description: string;
  link: string;
  canvasComponent: React.ReactNode;
  index: number;
}

function FeaturePanel({ title, description, link, canvasComponent, index }: FeaturePanelProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col md:flex-row items-center gap-12 py-24"
    >
      {/* Text Content */}
      <div className={`flex-1 ${isEven ? 'md:order-1' : 'md:order-2'}`}>
        <h3 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6">
          {title}
        </h3>
        <p className="text-muted text-lg leading-relaxed mb-6">
          {description}
        </p>
        <a
          href={link}
          className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors font-medium group"
        >
          Learn more
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* 3D Canvas */}
      <div className={`flex-1 ${isEven ? 'md:order-2' : 'md:order-1'}`}>
        <div className="relative w-full max-w-md mx-auto aspect-square">
          {/* Glow background */}
          <div className="absolute inset-0 bg-gradient-radial from-white/5 via-transparent to-transparent rounded-3xl" />
          
          {/* Canvas container */}
          <div className="relative w-full h-full min-h-[300px]">
            {canvasComponent}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const features = [
  {
    title: "Interconnected Financial Flows",
    description: "Our neural network architecture visualizes the complex web of global capital movement, enabling real-time tracking of funds across borders, currencies, and instruments.",
    link: "#",
    canvas: <FeatureCanvas1 />,
  },
  {
    title: "AI Market Intelligence",
    description: "Advanced machine learning models process millions of data points to predict market movements, identify opportunities, and mitigate risks before they materialize.",
    link: "#",
    canvas: <FeatureCanvas2 />,
  },
  {
    title: "Portfolio Performance Tracking",
    description: "Visualize your investments with real-time analytics. Track returns, analyze risk exposure, and optimize your allocation across asset classes with precision.",
    link: "#",
    canvas: <FeatureCanvas3 />,
  },
];

export default function FeatureShowcase() {
  return (
    <section id="platform" className="relative py-20 bg-surface">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-px h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
        <div className="absolute bottom-1/4 right-0 w-px h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-mono text-xs uppercase tracking-widest mb-6">
            Platform Features
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
            Built for the Future of Finance
          </h2>
        </motion.div>

        {/* Feature Panels */}
        <div className="space-y-8">
          {features.map((feature, index) => (
            <FeaturePanel
              key={feature.title}
              {...feature}
              index={index}
              canvasComponent={feature.canvas}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
