"use client";

import { motion } from "framer-motion";
import { 
  Bot, 
  Code2, 
  TrendingUp, 
  CreditCard, 
  Building2, 
  ShieldCheck 
} from "lucide-react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

function ServiceCard({ icon, title, description, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ scale: 1.03 }}
      className="group relative p-8 rounded-2xl glass glass-hover overflow-hidden"
    >
      {/* Top glow border on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-0 left-0 right-0 h-px bg-white/30 blur-sm opacity-0 group-hover:opacity-100" />
      
      {/* Icon */}
      <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6 text-white group-hover:bg-white/20 transition-colors">
        {icon}
      </div>
      
      {/* Content */}
      <h3 className="font-display text-xl font-semibold text-primary mb-3 group-hover:text-white transition-colors">
        {title}
      </h3>
      <p className="text-muted text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

const services = [
  {
    icon: <Bot className="w-7 h-7" />,
    title: "AI Portfolio Management",
    description: "Autonomous rebalancing with predictive ML models that learn from market patterns.",
  },
  {
    icon: <Code2 className="w-7 h-7" />,
    title: "FinTech API Suite",
    description: "RESTful + GraphQL APIs connecting your app to real-time markets in milliseconds.",
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    title: "Risk Intelligence Engine",
    description: "Deep learning models that quantify and hedge exposure with real-time alerts.",
  },
  {
    icon: <CreditCard className="w-7 h-7" />,
    title: "Embedded Payments",
    description: "Instant settlement infrastructure for any financial product or platform.",
  },
  {
    icon: <Building2 className="w-7 h-7" />,
    title: "Core Banking Software",
    description: "Cloud-native ledger and account management with 99.99% availability.",
  },
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: "Compliance Automation",
    description: "AI-driven KYC, AML, and regulatory reporting at scale with zero manual work.",
  },
];

export default function ServicesSection() {
  return (
    <section id="solutions" className="relative py-32 bg-void">
      {/* Background accent */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/3 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/2 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-mono text-xs uppercase tracking-widest mb-6">
            What We Provide
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
            Complete Financial Infrastructure
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            From AI-powered investing to embedded payments, we provide the building blocks for the future of finance.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
