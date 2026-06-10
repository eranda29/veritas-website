"use client";

import { motion } from "framer-motion";
import { MapPin, Shield, Search, FileCheck, Monitor, BarChart2 } from "lucide-react";

const positions = [
  {
    icon: MapPin,
    title: "Qatar-Focused Advisory",
    description:
      "Veritas Consultancy W.L.L. is a Doha-registered management consultancy (CR 227602) exclusively focused on serving regulated entities, financial institutions, and corporates operating within Qatar and the broader GCC region.",
    accent: "Registered. Committed. Qatar-Based.",
  },
  {
    icon: Shield,
    title: "AML/CFT Compliance Advisory",
    description:
      "Comprehensive AML/CFT advisory covering policy framework development, business risk assessments, customer due diligence procedures, and compliance documentation aligned to QFCRA and Central Bank of Qatar regulatory requirements.",
    accent: "Risk-Based. Regulatory-Aligned. Practical.",
  },
  {
    icon: Search,
    title: "AML/CFT Independent Reviews",
    description:
      "Independent AML/CFT review engagements assessing framework adequacy, identifying control gaps, and supporting organisations in preparing for regulatory examinations, board reporting, and governance requirements.",
    accent: "Independent. Objective. Rigorous.",
  },
  {
    icon: FileCheck,
    title: "Regulatory Compliance Solutions",
    description:
      "End-to-end regulatory compliance support — from gap analysis and framework design to policy documentation, training materials, and ongoing compliance monitoring assistance for regulated entities and corporates.",
    accent: "Framework-Led. Defensible. Comprehensive.",
  },
  {
    icon: Monitor,
    title: "AML Software Implementation Support",
    description:
      "Advisory support for the selection, configuration, and implementation of AML/CFT technology solutions — ensuring systems align to regulatory requirements, institutional risk appetite, and operational workflows.",
    accent: "Technology-Enabled. Operationally Sound.",
  },
  {
    icon: BarChart2,
    title: "Governance, Risk & Compliance",
    description:
      "Enterprise-wide GRC advisory encompassing governance framework design, risk management methodology, compliance programme development, and structured management reporting for accountable, well-governed operations.",
    accent: "Structured. Accountable. Transparent.",
  },
];

export default function Positioning() {
  return (
    <section className="section-padding bg-[#0D0F18] relative overflow-hidden">
      {/* Top border gradient */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00A99D]/30 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00A99D]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00A99D] text-[10px] tracking-[0.3em] uppercase font-medium mb-4 block">
            Who We Are
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] mb-5">
            Our Market Position
          </h2>
          <p className="text-[#8B92A0] text-lg max-w-2xl mx-auto leading-relaxed">
            Six core pillars define how Veritas Consultancy W.L.L. delivers institutional-grade
            advisory and compliance value to its clients across Qatar and the GCC.
          </p>
          <div className="w-16 h-px bg-[#00A99D]/50 mx-auto mt-8" />
        </motion.div>

        {/* Cards — 2-col grid, 3 rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {positions.map((pos, i) => {
            const Icon = pos.icon;
            return (
              <motion.div
                key={pos.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="group relative p-8 rounded-2xl bg-[#080A0F] border border-[#00A99D]/12 hover:border-[#00A99D]/35 transition-all duration-400 overflow-hidden"
              >
                {/* Corner glow */}
                <div
                  aria-hidden
                  className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(0,169,157,0.06) 0%, transparent 70%)" }}
                />

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#00A99D]/8 border border-[#00A99D]/20 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-[#00A99D]" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-[#F5F0E8] mb-3">{pos.title}</h3>

                {/* Description */}
                <p className="text-[#8B92A0] text-sm leading-relaxed mb-5">{pos.description}</p>

                {/* Accent line */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-[#00A99D]/50" />
                  <span className="text-[#00A99D] text-[10px] tracking-[0.2em] uppercase font-medium">
                    {pos.accent}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
