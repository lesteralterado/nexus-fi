"use client";

import { MessageCircle, Users, Code2 } from "lucide-react";

const footerLinks = {
  solutions: [
    { name: "AI Portfolio", href: "#" },
    { name: "API Suite", href: "#" },
    { name: "Risk Engine", href: "#" },
    { name: "Payments", href: "#" },
  ],
  company: [
    { name: "About", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Press", href: "#" },
  ],
  legal: [
    { name: "Privacy", href: "#" },
    { name: "Terms", href: "#" },
    { name: "Security", href: "#" },
    { name: "Compliance", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-void pt-20 pb-8">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-white via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-3 mb-4">
              <div className="relative">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 2L37.3205 12V28L20 38L2.67949 28V12L20 2Z"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <path
                    d="M20 2V38M2.67949 12L37.3205 28M37.3205 12L2.67949 28"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                    opacity="0.5"
                  />
                  <circle cx="20" cy="20" r="4" fill="#FFFFFF" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-primary">
                NexusFi
              </span>
            </a>
            <p className="text-muted text-sm leading-relaxed max-w-xs mb-6">
              AI-powered financial software that automates capital, scales investments, and connects your money to the future.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors"
              >
                <Users className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors"
              >
                <Code2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} NexusFi. All rights reserved.
          </p>
          <p className="text-muted/60 text-xs">
            Built with precision in San Francisco & New York
          </p>
        </div>
      </div>
    </footer>
  );
}
