"use client";

import { motion, type Variants } from "framer-motion";
import {
  BookOpen,
  Shield,
  Globe,
  ClipboardList,
  FileText,
  TrendingUp,
  Building2,
  BarChart2,
  Globe2,
} from "lucide-react";

const services = [
  {
    id: "A",
    icon: BookOpen,
    title: "Accounting & Bookkeeping Support",
    description:
      "Reliable accounting support, management reporting, ledger reviews, reconciliations, and finance process improvement for Qatar-based businesses.",
    tags: ["Management Reporting", "Ledger Reviews", "Reconciliations"],
  },
  {
    id: "B",
    icon: Shield,
    title: "AML/CFT Compliance Advisory",
    description:
      "AML/CFT policies, procedures, risk assessments, remediation support, independent review preparation, and compliance framework documentation.",
    tags: ["Risk Assessments", "Policy Development", "Remediation Support"],
  },
  {
    id: "C",
    icon: Globe,
    title: "Transfer Pricing Documentation",
    description:
      "Preparation support for Local Files, Master Files, related-party transaction analysis, and Qatar transfer pricing compliance documentation.",
    tags: ["Local File Support", "Master File Support", "Related-Party Analysis"],
  },
  {
    id: "D",
    icon: ClipboardList,
    title: "Internal Control & Internal Audit Support",
    description:
      "Internal control reviews, process walkthroughs, risk-control matrices, compliance gap assessments, and management reporting support.",
    tags: ["Control Reviews", "Risk-Control Matrices", "Gap Assessments"],
  },
  {
    id: "E",
    icon: FileText,
    title: "Policy & Procedure Development",
    description:
      "Practical policies, SOPs, governance documents, delegation matrices, and compliance manuals tailored to each client's operating model.",
    tags: ["SOPs", "Governance Docs", "Compliance Manuals"],
  },
  {
    id: "F",
    icon: TrendingUp,
    title: "Management Consultancy Services",
    description:
      "Strategic, operational, financial, and compliance advisory services to support business growth and operational excellence.",
    tags: ["Strategic Advisory", "Operational Support", "Financial Guidance"],
  },
  {
    id: "G",
    icon: Building2,
    title: "Business Process Outsourcing Advisory",
    description:
      "Support for outsourcing non-core finance, compliance, administration, and back-office processes to optimise operations.",
    tags: ["Finance Outsourcing", "Admin Support", "Back-Office"],
  },
  {
    id: "H",
    icon: BarChart2,
    title: "Feasibility Study & Business Advisory",
    description:
      "Commercial, financial, and operational feasibility studies designed to support investment decisions and business planning.",
    tags: ["Commercial Feasibility", "Financial Modelling", "Investment Planning"],
  },
  {
    id: "I",
    icon: Globe2,
    title: "Global Accounting & Tax Support",
    description:
      "Accounting, bookkeeping, finance support, and U.S. Form 1040 tax preparation assistance for CPA firms and international businesses across GCC and global markets.",
    tags: ["CPA Firm Support", "US Form 1040", "GCC Coverage"],
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-[#080A0F] relative overflow-hidden">
      {/* Subtle orb */}
      <div aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#00A99D]/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00A99D] text-[10px] tracking-[0.3em] uppercase font-medium mb-4 block">
            What We Offer
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] mb-5">
            Our Advisory Services
          </h2>
          <p className="text-[#8B92A0] text-lg max-w-2xl mx-auto leading-relaxed">
            A comprehensive suite of advisory and compliance support services tailored for
            businesses operating across Qatar, GCC, and international markets.
          </p>
          <div className="w-16 h-px bg-[#00A99D]/50 mx-auto mt-8" />
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                variants={cardVariants}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="group relative p-7 rounded-xl bg-[#0D0F18] border border-[#00A99D]/10 hover:border-[#00A99D]/35 transition-all duration-400 hover:shadow-xl hover:shadow-[#00A99D]/5 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-lg bg-[#00A99D]/10 border border-[#00A99D]/20 flex items-center justify-center mb-5 group-hover:bg-[#00A99D]/15 transition-colors">
                  <Icon className="w-5 h-5 text-[#00A99D]" strokeWidth={1.5} />
                </div>

                {/* Label */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[8px] font-bold text-[#00A99D]/60 tracking-[0.3em] uppercase bg-[#00A99D]/5 px-2 py-0.5 rounded">
                    Service {service.id}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-semibold text-[#F5F0E8] mb-3 leading-snug">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#8B92A0] text-sm leading-relaxed mb-5">{service.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-[#4A5060] bg-[#111420] border border-[#00A99D]/8 rounded px-2 py-0.5 tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover glow */}
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{ background: "radial-gradient(circle at 50% 0%, rgba(0,169,157,0.04) 0%, transparent 60%)" }}
                />
              </motion.article>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href="https://wa.me/97430216078"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#00A99D]/40 hover:border-[#00A99D] hover:bg-[#00A99D]/5 text-[#7DC8C3] text-sm font-medium rounded tracking-wide transition-all duration-200"
          >
            Discuss your requirements
          </a>
        </motion.div>
      </div>
    </section>
  );
}
