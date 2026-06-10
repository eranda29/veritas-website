"use client";

import { motion } from "framer-motion";
import { Building2, Truck, Briefcase, HardHat, Home, ShieldCheck } from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "SMEs",
    description:
      "Small and medium enterprises across Qatar and the GCC seeking finance, compliance, and advisory support to scale responsibly.",
  },
  {
    icon: Truck,
    title: "Trading Companies",
    description:
      "Trading and import/export businesses requiring robust accounting, compliance frameworks, and operational advisory.",
  },
  {
    icon: Briefcase,
    title: "Professional Services",
    description:
      "Professional services firms including legal, advisory, and consulting practices needing structured finance and compliance support.",
  },
  {
    icon: HardHat,
    title: "Contracting & Projects",
    description:
      "Contracting, engineering, and project-based businesses with complex accounting, reporting, and compliance requirements.",
  },
  {
    icon: Home,
    title: "Family Businesses",
    description:
      "Family-owned enterprises seeking governance, policy documentation, finance transformation, and succession advisory support.",
  },
  {
    icon: ShieldCheck,
    title: "Regulated Entities",
    description:
      "Entities operating under QFCRA, Central Bank of Qatar, or other regulatory frameworks requiring AML/CFT and compliance advisory.",
  },
];

export default function Industries() {
  return (
    <section className="section-padding bg-[#080A0F] relative">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00A99D]/20 to-transparent" />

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
            Who We Serve
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] mb-5">
            Industries Served
          </h2>
          <p className="text-[#8B92A0] text-lg max-w-2xl mx-auto leading-relaxed">
            We work with a diverse range of businesses across Qatar and the GCC, bringing
            sector-relevant experience to every engagement.
          </p>
          <div className="w-16 h-px bg-[#00A99D]/50 mx-auto mt-8" />
        </motion.div>

        {/* Industry cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex gap-4 p-6 rounded-xl bg-[#0D0F18] border border-[#00A99D]/10 hover:border-[#00A99D]/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-[#00A99D]/8 border border-[#00A99D]/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#00A99D]/15 transition-colors">
                  <Icon className="w-5 h-5 text-[#00A99D]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F0E8] mb-1.5">
                    {industry.title}
                  </h3>
                  <p className="text-[#8B92A0] text-sm leading-relaxed">{industry.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* International coverage note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 p-6 rounded-xl border border-[#00A99D]/15 bg-[#00A99D]/3 text-center"
        >
          <p className="text-[#8B92A0] text-sm">
            We also serve{" "}
            <span className="text-[#7DC8C3] font-medium">international CPA firms</span> and{" "}
            <span className="text-[#7DC8C3] font-medium">companies requiring AML/CFT and transfer pricing support</span>{" "}
            across GCC and global markets.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
