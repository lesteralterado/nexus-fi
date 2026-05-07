"use client";

import dynamic from "next/dynamic";
import HeroText from "./HeroText";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas"),
  { ssr: false }
);

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient mesh */}
      <div className="absolute inset-0 bg-gradient-radial from-white/5 via-transparent to-white/5 pointer-events-none" />
      
      {/* Mobile fallback gradient */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-50 lg:hidden" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="py-20 lg:py-0">
            <HeroText />
          </div>
          
          {/* 3D Canvas - hidden on mobile */}
          <div className="hidden lg:block relative h-[600px]">
            <HeroCanvas />
          </div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent pointer-events-none" />
    </section>
  );
}
