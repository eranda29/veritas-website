"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ChevronDown } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" as const },
});

export default function Hero() {
  const scrollToServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080A0F]"
    >
      {/* Animated orbs */}
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-[10%] w-[480px] h-[480px] rounded-full bg-[#00A99D]/6 blur-[120px] animate-float-slow" />
        <div className="absolute bottom-[20%] right-[8%] w-[380px] h-[380px] rounded-full bg-[#00A99D]/4 blur-[100px] animate-float-medium" />
        <div className="absolute top-[55%] left-[55%] w-[280px] h-[280px] rounded-full bg-blue-900/8 blur-[80px] animate-float-fast" />
        <div className="absolute top-[30%] right-[30%] w-[200px] h-[200px] rounded-full bg-[#00A99D]/3 blur-[60px] animate-float-slow" style={{ animationDelay: "-3s" }} />
      </div>

      {/* Grid pattern */}
      <div aria-hidden className="absolute inset-0 bg-grid-pattern opacity-100 pointer-events-none" />

      {/* Bottom fade */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#080A0F] to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-24">

        {/* Badge */}
        <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#00A99D]/30 bg-[#00A99D]/5 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00A99D] animate-pulse" />
          <span className="text-[#00A99D] text-[10px] tracking-[0.25em] uppercase font-medium">
            Veritas Consultancy W.L.L. — Doha, Qatar
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.1)}
          className="font-display text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] font-bold leading-[1.1] tracking-tight mb-7"
        >
          Qatar&apos;s Premier{" "}
          <span className="gold-gradient">Governance, Risk &amp; Compliance</span>{" "}
          Advisory — Delivering{" "}
          <span className="gold-gradient">Regulatory Excellence</span>{" "}
          Across Qatar and the GCC.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeUp(0.2)}
          className="text-[#8B92A0] text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Veritas Consultancy W.L.L. is a Doha-registered management and regulatory advisory
          firm specialising in AML/CFT compliance advisory, independent reviews, regulatory
          compliance solutions, AML software implementation support, and financial advisory —
          serving regulated entities and corporates across Qatar and the GCC.
        </motion.p>

        {/* Buttons */}
        <motion.div
          {...fadeUp(0.3)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a
            href="https://wa.me/97430216078"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-8 py-4 bg-[#00A99D] hover:bg-[#7DC8C3] text-[#080A0F] font-bold text-sm rounded tracking-widest uppercase transition-all duration-200 group shadow-lg shadow-[#00A99D]/20"
          >
            <MessageCircle className="w-4 h-4" />
            Speak to an Advisor
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            onClick={scrollToServices}
            className="flex items-center gap-2.5 px-8 py-4 border border-[#00A99D]/35 hover:border-[#00A99D]/70 text-[#7DC8C3] hover:bg-[#00A99D]/5 font-medium text-sm rounded tracking-widest uppercase transition-all duration-200"
          >
            View Services
          </button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-wrap items-start justify-center gap-x-12 gap-y-6 pt-10 border-t border-[#00A99D]/10"
        >
          {[
            { value: "AML/CFT Advisory", label: "Specialist Practice" },
            { value: "Governance, Risk & Compliance", label: "Advisory Focus" },
            { value: "CR 227602", label: "Registered in Qatar" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-lg font-semibold text-[#00A99D] mb-1">{s.value}</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#4A5060]">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#4A5060] flex flex-col items-center gap-1"
      >
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.div>
    </section>
  );
}
