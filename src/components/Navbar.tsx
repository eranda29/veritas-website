"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import VeritasLogo from "@/components/VeritasLogo";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Specialisms", href: "#specialisms" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    // Wait for menu close animation (250ms) before scrolling,
    // then offset by navbar height (h-20 = 80px) so content isn't hidden under the bar
    setTimeout(() => {
      const el = document.querySelector(href);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }, 300);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#080A0F]/92 backdrop-blur-2xl border-b border-[#00A99D]/10 shadow-2xl shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("#home")}
            className="focus:outline-none group"
            aria-label="Veritas Consultancy — Home"
          >
            <VeritasLogo className="h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-80" />
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="relative text-[#8B92A0] hover:text-[#F5F0E8] text-sm tracking-wide transition-colors duration-200 group focus:outline-none"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#00A99D] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA button */}
          <div className="hidden md:flex">
            <a
              href="https://wa.me/97430216078"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#00A99D] hover:bg-[#7DC8C3] text-[#080A0F] text-xs font-bold rounded tracking-widest uppercase transition-all duration-200 group"
            >
              Speak to an Advisor
              <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-[#F5F0E8] p-2 focus:outline-none"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[#080A0F]/95 backdrop-blur-2xl border-b border-[#00A99D]/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left px-4 py-3.5 text-[#8B92A0] hover:text-[#F5F0E8] hover:bg-[#00A99D]/5 rounded text-sm tracking-wide transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              <div className="pt-4 border-t border-[#00A99D]/10 mt-2">
                <a
                  href="https://wa.me/97430216078"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-5 py-3.5 bg-[#00A99D] hover:bg-[#7DC8C3] text-[#080A0F] text-xs font-bold rounded tracking-widest uppercase transition-colors"
                >
                  Speak to an Advisor
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
