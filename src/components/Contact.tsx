"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, MessageCircle, Building } from "lucide-react";

const services = [
  "Accounting & Bookkeeping Support",
  "AML/CFT Compliance Advisory",
  "Transfer Pricing Documentation",
  "Internal Control & Audit Support",
  "Policy & Procedure Development",
  "Management Consultancy Services",
  "Business Process Outsourcing Advisory",
  "Feasibility Study & Business Advisory",
  "Global Accounting & Tax Support",
  "Other / General Enquiry",
];

type FormState = { name: string; contact: string; service: string; message: string };
type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", contact: "", service: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    /* TODO: connect to Formspree / Resend / EmailJS / CRM
       Example with Formspree:
       const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
         method: "POST", headers: { "Content-Type": "application/json" },
         body: JSON.stringify(form),
       });
       if (res.ok) setStatus("success"); else setStatus("error");
    */
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("success");
    setForm({ name: "", contact: "", service: "", message: "" });
  };

  const inputClass =
    "w-full bg-[#080A0F] border border-[#00A99D]/15 hover:border-[#00A99D]/30 focus:border-[#00A99D]/60 focus:outline-none rounded-lg px-4 py-3.5 text-[#F5F0E8] text-sm placeholder-[#4A5060] transition-colors";

  return (
    <section id="contact" className="section-padding bg-[#0D0F18] relative overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00A99D]/20 to-transparent" />
      <div aria-hidden className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#00A99D]/3 blur-[100px] pointer-events-none" />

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
            Get in Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] mb-5">
            Contact Us
          </h2>
          <p className="text-[#8B92A0] text-lg max-w-2xl mx-auto leading-relaxed">
            Speak to a member of our advisory team about your compliance, finance, or
            outsourcing requirements.
          </p>
          <div className="w-16 h-px bg-[#00A99D]/50 mx-auto mt-8" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact info — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Office address */}
            <div className="p-6 rounded-xl bg-[#080A0F] border border-[#00A99D]/12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#00A99D]/10 border border-[#00A99D]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-[#00A99D]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-2">Office Address</p>
                  <p className="text-[#F5F0E8] text-sm leading-relaxed">
                    Al-Faisaliya Tower<br />
                    Zone 38, Street 231, Building 85<br />
                    3rd Floor, Office No. 02<br />
                    Al Saad, Doha<br />
                    State of Qatar
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="p-6 rounded-xl bg-[#080A0F] border border-[#00A99D]/12">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#00A99D]/10 border border-[#00A99D]/20 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#00A99D]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-1">Email</p>
                  <a
                    href="mailto:info@veritasqatar.com"
                    className="text-[#7DC8C3] text-sm hover:text-[#00A99D] transition-colors"
                  >
                    info@veritasqatar.com
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="p-6 rounded-xl bg-[#080A0F] border border-[#00A99D]/12 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#00A99D]/10 border border-[#00A99D]/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#00A99D]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-1">Office</p>
                  <a
                    href="tel:+97444442275"
                    className="text-[#7DC8C3] text-sm hover:text-[#00A99D] transition-colors"
                  >
                    +974 4444 2275
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-1">WhatsApp</p>
                  <a
                    href="https://wa.me/97430216078"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7DC8C3] text-sm hover:text-[#25D366] transition-colors"
                  >
                    +974 3021 6078
                  </a>
                </div>
              </div>
            </div>

            {/* CR */}
            <div className="p-5 rounded-xl bg-[#080A0F] border border-[#00A99D]/12">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#00A99D]/10 border border-[#00A99D]/20 flex items-center justify-center shrink-0">
                  <Building className="w-5 h-5 text-[#00A99D]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-1">CR Number</p>
                  <p className="text-[#7DC8C3] text-sm font-mono">227602</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Inquiry form — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="p-8 rounded-2xl bg-[#080A0F] border border-[#00A99D]/12">
              <h3 className="font-display text-xl font-bold text-[#F5F0E8] mb-2">Send an Enquiry</h3>
              <p className="text-[#8B92A0] text-sm mb-7">
                Complete the form and a member of our team will respond promptly.
              </p>

              {status === "success" ? (
                <div className="py-12 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#00A99D]/15 border border-[#00A99D]/30 flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#00A99D] text-2xl">✓</span>
                  </div>
                  <h4 className="font-display text-xl font-semibold text-[#F5F0E8] mb-2">Enquiry Received</h4>
                  <p className="text-[#8B92A0] text-sm">
                    Thank you for reaching out. We will be in touch shortly.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-[#00A99D] text-xs hover:text-[#7DC8C3] underline underline-offset-2"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>

                  {/* Email / Mobile */}
                  <div>
                    <label className="block text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-1.5">
                      Email / Mobile *
                    </label>
                    <input
                      type="text"
                      name="contact"
                      value={form.contact}
                      onChange={handleChange}
                      required
                      placeholder="Email address or mobile number"
                      className={inputClass}
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-1.5">
                      Service Required
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="">Select a service...</option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[10px] text-[#4A5060] tracking-[0.2em] uppercase mb-1.5">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Briefly describe what you need support with..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 bg-[#00A99D] hover:bg-[#7DC8C3] disabled:opacity-60 text-[#080A0F] text-xs font-bold rounded tracking-widest uppercase transition-all duration-200 shadow-lg shadow-[#00A99D]/15"
                  >
                    {status === "submitting" ? "Sending..." : "Submit Enquiry"}
                  </button>

                  <p className="text-[#4A5060] text-[10px] text-center">
                    Your information is kept confidential and never shared with third parties.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
