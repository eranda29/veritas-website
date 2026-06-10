"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const partners = [
  {
    id: "partner-1",
    name: "Founding Partner",
    role: "To Be Announced",
    imageSrc: "/partner-1.jpg",
  },
  {
    id: "partner-2",
    name: "Founding Partner",
    role: "To Be Announced",
    imageSrc: "/partner-2.jpg",
  },
];

function PartnerCard({ partner, index }: { partner: (typeof partners)[0]; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group text-center p-8 rounded-2xl bg-[#080A0F] border border-[#00A99D]/12 hover:border-[#00A99D]/35 transition-all duration-400"
    >
      {/* Photo — falls back to branded placeholder */}
      <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-5 border-2 border-[#00A99D]/20 group-hover:border-[#00A99D]/50 transition-colors">
        {!imgError ? (
          <Image
            src={partner.imageSrc}
            alt={partner.name}
            width={128}
            height={128}
            className="object-cover w-full h-full"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-[#0D0F18] flex items-center justify-center">
            <span className="text-[#00A99D]/30 text-4xl font-light select-none">V</span>
          </div>
        )}
      </div>

      <div className="w-8 h-px bg-[#00A99D]/40 mx-auto mb-4" />
      <h3 className="font-display text-xl font-bold text-[#F5F0E8] mb-1">{partner.name}</h3>
      <p className="text-[#00A99D] text-[10px] tracking-[0.25em] uppercase font-medium">
        {partner.role}
      </p>
    </motion.div>
  );
}

export default function FoundingPartners() {
  return (
    <section id="founding-partners" className="section-padding bg-[#0D0F18] relative overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00A99D]/30 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00A99D]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#00A99D] text-[10px] tracking-[0.3em] uppercase font-medium mb-4 block">
            Our Leadership
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] mb-5">
            Founding Partners
          </h2>
          <p className="text-[#8B92A0] text-lg max-w-2xl mx-auto leading-relaxed">
            Veritas Consultancy W.L.L. is led by experienced professionals with deep expertise
            in regulatory advisory, compliance, and financial governance across Qatar and the GCC.
          </p>
          <div className="w-16 h-px bg-[#00A99D]/50 mx-auto mt-8" />
        </motion.div>

        {/* Partner cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {partners.map((partner, i) => (
            <PartnerCard key={partner.id} partner={partner} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
