"use client";

import { motion } from "framer-motion";
import { Search, MapPin, FileCheck, HeadphonesIcon } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Understanding Your Business Model",
    description:
      "We begin every engagement by deeply understanding your business model, operating environment, regulatory obligations, and risk profile. There are no generic templates — every client engagement is structured around your specific context.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Risk & Compliance Mapping",
    description:
      "We systematically identify and map compliance obligations, operational risks, control gaps, and documentation requirements. This forms the foundation for structured, defensible advisory work.",
  },
  {
    number: "03",
    icon: FileCheck,
    title: "Documentation & Remediation",
    description:
      "We prepare practical, high-quality documentation — policies, procedures, compliance frameworks, financial analyses, and reports — designed to meet regulatory standards and support management decision-making.",
  },
  {
    number: "04",
    icon: HeadphonesIcon,
    title: "Ongoing Support & Reporting",
    description:
      "Our engagement does not end with report delivery. We provide ongoing advisory support, periodic reviews, and management reporting to ensure our clients maintain compliance and operational effectiveness over time.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="section-padding bg-[#0D0F18] relative overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00A99D]/20 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00A99D]/20 to-transparent" />

      {/* Background orb */}
      <div aria-hidden className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#00A99D]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00A99D] text-[10px] tracking-[0.3em] uppercase font-medium mb-4 block">
            How We Work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] mb-5">
            Our Approach
          </h2>
          <p className="text-[#8B92A0] text-lg max-w-2xl mx-auto leading-relaxed">
            A structured, four-stage methodology that delivers clarity, accountability, and
            measurable outcomes for every client engagement.
          </p>
          <div className="w-16 h-px bg-[#00A99D]/50 mx-auto mt-8" />
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connector line */}
          <div
            aria-hidden
            className="hidden lg:block absolute left-[calc(50%-0.5px)] top-10 bottom-10 w-px bg-gradient-to-b from-[#00A99D]/30 via-[#00A99D]/10 to-transparent"
          />

          <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-x-20 lg:gap-y-14">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isRight = i % 2 === 1;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isRight ? 24 : -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className={`relative flex gap-5 ${isRight ? "lg:mt-20" : ""}`}
                >
                  {/* Number badge */}
                  <div className="shrink-0 flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full border border-[#00A99D]/30 bg-[#080A0F] flex items-center justify-center relative">
                      <span className="font-display text-[#00A99D] text-lg font-bold">{step.number}</span>
                    </div>
                    <div className="lg:hidden flex-1 w-px bg-[#00A99D]/15 mt-3 mb-1 min-h-[2rem]" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-2.5 mb-3">
                      <Icon className="w-4 h-4 text-[#00A99D]" strokeWidth={1.5} />
                      <h3 className="font-display text-xl font-bold text-[#F5F0E8]">{step.title}</h3>
                    </div>
                    <p className="text-[#8B92A0] text-sm leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-[#8B92A0] text-sm mb-6">
            Ready to begin? Let us understand your business and map out the right support.
          </p>
          <a
            href="https://wa.me/97430216078"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#00A99D] hover:bg-[#7DC8C3] text-[#080A0F] text-xs font-bold rounded tracking-widest uppercase transition-all duration-200 shadow-lg shadow-[#00A99D]/15"
          >
            Start the Conversation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
