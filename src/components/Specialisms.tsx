"use client";

import { motion } from "framer-motion";
import { Shield, Globe, BookOpen, BarChart2, ClipboardList, Building2, ChevronRight } from "lucide-react";

const specialisms = [
  {
    id: "aml-cft",
    icon: Shield,
    title: "AML/CFT Compliance Consultancy",
    subtitle: "Anti-Money Laundering & Counter-Financing of Terrorism",
    description:
      "We provide practical, risk-based AML/CFT compliance advisory to businesses operating under Qatar Financial Centre (QFC), QFCRA, and Central Bank of Qatar regulatory frameworks.",
    points: [
      "AML/CFT policy and procedure development",
      "Business risk assessment (BRA) preparation support",
      "Customer risk assessment framework design",
      "Independent compliance review preparation support",
      "AML/CFT training framework documentation",
      "Compliance gap analysis and remediation roadmap",
    ],
  },
  {
    id: "transfer-pricing",
    icon: Globe,
    title: "Transfer Pricing Local File & Master File Support",
    subtitle: "OECD-Aligned Transfer Pricing Documentation",
    description:
      "We support businesses in preparing transfer pricing documentation aligned to OECD guidelines and Qatar's transfer pricing requirements — reducing compliance risk in related-party transactions.",
    points: [
      "Local File preparation support",
      "Master File documentation assistance",
      "Related-party transaction identification and analysis",
      "Arm's length principle benchmarking support",
      "Transfer pricing policy documentation",
      "Inter-company agreement review support",
    ],
  },
  {
    id: "finance-outsourcing",
    icon: BookOpen,
    title: "Finance Function & Bookkeeping Outsourcing",
    subtitle: "Managed Accounting & Finance Support",
    description:
      "We deliver structured, reliable accounting and finance function support for businesses seeking to improve financial visibility, reporting quality, and operational efficiency.",
    points: [
      "Monthly bookkeeping and ledger management",
      "Management accounts preparation",
      "Bank and account reconciliations",
      "Chart of accounts design and restructuring",
      "Finance process documentation and improvement",
      "Accounting system setup and review support",
    ],
  },
  {
    id: "feasibility",
    icon: BarChart2,
    title: "Feasibility Studies & Investment Advisory",
    subtitle: "Commercial, Financial & Operational Feasibility",
    description:
      "We prepare rigorous feasibility studies and business advisory reports to support investment decisions, new ventures, expansions, and project financing requirements.",
    points: [
      "Commercial feasibility assessment",
      "Financial model preparation and review",
      "Market and demand analysis support",
      "Operational readiness assessment",
      "Investment return and risk analysis",
      "Business plan and executive summary support",
    ],
  },
  {
    id: "internal-control",
    icon: ClipboardList,
    title: "Internal Control & Internal Audit Support",
    subtitle: "Risk-Based Control Assessment & Assurance Support",
    description:
      "We support organisations in reviewing, documenting, and strengthening their internal control environments — providing management with greater confidence in operational and financial processes.",
    points: [
      "Internal control review and documentation",
      "Process walkthrough and flow mapping",
      "Risk-control matrix (RCM) preparation",
      "Compliance gap assessment",
      "Management letter preparation support",
      "Control improvement recommendations",
    ],
  },
  {
    id: "bpo",
    icon: Building2,
    title: "BPO Advisory",
    subtitle: "Business Process Outsourcing Strategy & Support",
    description:
      "We advise businesses on how to structure, manage, and optimise outsourcing arrangements for non-core finance, compliance, and administrative functions across GCC markets.",
    points: [
      "Outsourcing readiness assessment",
      "Scope definition and vendor selection support",
      "SLA and KPI framework development",
      "Transition planning and process documentation",
      "Ongoing outsourced finance and compliance support",
      "Back-office process design and improvement",
    ],
  },
];

export default function Specialisms() {
  return (
    <section id="specialisms" className="section-padding bg-[#080A0F] relative">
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
            Deep Expertise
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] mb-5">
            Our Specialist Services
          </h2>
          <p className="text-[#8B92A0] text-lg max-w-2xl mx-auto leading-relaxed">
            In-depth advisory and compliance support across six specialist practice areas —
            each delivered with the rigour and precision of senior advisory engagement.
          </p>
          <div className="w-16 h-px bg-[#00A99D]/50 mx-auto mt-8" />
        </motion.div>

        {/* Specialisms grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {specialisms.map((spec, i) => {
            const Icon = spec.icon;
            return (
              <motion.article
                key={spec.id}
                id={spec.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                className="group p-8 rounded-2xl bg-[#0D0F18] border border-[#00A99D]/10 hover:border-[#00A99D]/30 transition-all duration-400"
              >
                {/* Header row */}
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#00A99D]/10 border border-[#00A99D]/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-[#00A99D]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F5F0E8] leading-snug mb-1">
                      {spec.title}
                    </h3>
                    <span className="text-[#00A99D] text-[10px] tracking-[0.2em] uppercase font-medium">
                      {spec.subtitle}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[#8B92A0] text-sm leading-relaxed mb-6">{spec.description}</p>

                {/* Key services */}
                <div className="border-t border-[#00A99D]/8 pt-5">
                  <p className="text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-3">
                    Scope Includes
                  </p>
                  <ul className="grid grid-cols-1 gap-2">
                    {spec.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[#8B92A0] text-sm">
                        <ChevronRight className="w-3.5 h-3.5 text-[#00A99D] mt-0.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="mt-6 pt-5 border-t border-[#00A99D]/8">
                  <a
                    href="https://wa.me/97430216078"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#00A99D] text-xs font-semibold tracking-wide hover:text-[#E8D5A3] transition-colors group/link"
                  >
                    Enquire about this service
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
