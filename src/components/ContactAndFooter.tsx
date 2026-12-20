"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { Lang, PROFILE } from "@/data/profile";

interface ContactAndFooterProps {
  lang: Lang;
}

export default function ContactAndFooter({ lang }: ContactAndFooterProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored silently
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Academic Inquiry from ${name.trim() || "Portfolio Visitor"}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\n${name.trim()}\n${senderEmail.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section
        id="contact"
        className="relative py-20 sm:py-28 border-t border-[#6B1D2F]/12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6 space-y-6"
            >
              <div>
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#6B1D2F] font-body-lit">
                  <span className="w-8 h-[1.5px] bg-[#C4963E]" />
                  {PROFILE.ui.contactEyebrow[lang]}
                </div>
                <h2
                  className={`mt-3 text-3xl sm:text-4xl font-semibold text-[#1F1A17] leading-tight ${
                    lang === "hi" ? "font-display-hi" : "font-serif-en-display"
                  }`}
                >
                  {PROFILE.ui.contactTitle[lang]}
                </h2>
                <p className="mt-3 font-body-lit text-sm sm:text-base text-[#5C5048] leading-relaxed max-w-xl">
                  {PROFILE.ui.contactSubtitle[lang]}
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Email Card */}
                <div className="rounded-2xl bg-[#FFFDF9] border border-[#6B1D2F]/14 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-[0_8px_24px_rgba(31,26,23,0.04)]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3.5 min-w-0 group"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#6B1D2F]/8 border border-[#C4963E]/40 flex items-center justify-center text-[#6B1D2F] shrink-0">
                      <Mail className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs text-[#6B5D54] font-body-lit">Email</div>
                      <div className="text-sm sm:text-base font-semibold text-[#1F1A17] group-hover:text-[#6B1D2F] transition-colors truncate">
                        {PROFILE.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FAF6F0] border border-[#6B1D2F]/20 text-xs font-semibold text-[#6B1D2F] hover:bg-[#6B1D2F] hover:text-[#FAF6F0] transition-all cursor-pointer shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? PROFILE.ui.copied[lang] : PROFILE.ui.copyEmail[lang]}
                  </button>
                </div>

                {/* LinkedIn Card */}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-[#FFFDF9] border border-[#6B1D2F]/14 p-4 sm:p-5 flex items-center justify-between gap-3 shadow-[0_8px_24px_rgba(31,26,23,0.04)] hover:border-[#C4963E]/70 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-11 h-11 rounded-xl bg-[#6B1D2F]/8 border border-[#C4963E]/40 flex items-center justify-center text-[#6B1D2F] shrink-0">
                      <Linkedin className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs text-[#6B5D54] font-body-lit">
                        {PROFILE.ui.openLinkedin[lang]}
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-[#1F1A17] group-hover:text-[#6B1D2F] transition-colors truncate">
                        linkedin.com/in/pushpanjali-singh
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#C4963E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                </a>

                {/* College Address Card */}
                <div className="rounded-2xl bg-[#FFFDF9] border border-[#6B1D2F]/14 p-4 sm:p-5 flex items-start gap-3.5 shadow-[0_8px_24px_rgba(31,26,23,0.04)]">
                  <span className="w-11 h-11 rounded-xl bg-[#6B1D2F]/8 border border-[#C4963E]/40 flex items-center justify-center text-[#6B1D2F] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-[#6B5D54] font-body-lit">
                      {lang === "hi" ? "वर्तमान महाविद्यालय" : "Institution"}
                    </div>
                    <div className="text-sm font-semibold text-[#1F1A17] font-body-lit leading-snug mt-0.5">
                      {PROFILE.currentCollege[lang]}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Message Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="lg:col-span-6 rounded-3xl bg-[#FFFDF9] border border-[#C4963E]/45 p-6 sm:p-8 shadow-[0_18px_46px_rgba(107,29,47,0.08)] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#4A3F38] font-body-lit">
                    {PROFILE.ui.formName[lang]}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === "hi" ? "उदा. डॉ. रमेश शर्मा" : "e.g. Dr. Ramesh Sharma"}
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#6B1D2F]/18 px-3.5 py-2.5 text-sm text-[#1F1A17] placeholder:text-[#9A8A7E] focus:outline-none focus:border-[#6B1D2F] focus:ring-2 focus:ring-[#C4963E]/25 font-body-lit"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#4A3F38] font-body-lit">
                    {PROFILE.ui.formEmail[lang]}
                  </span>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@university.ac.in"
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#6B1D2F]/18 px-3.5 py-2.5 text-sm text-[#1F1A17] placeholder:text-[#9A8A7E] focus:outline-none focus:border-[#6B1D2F] focus:ring-2 focus:ring-[#C4963E]/25 font-body-lit"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#4A3F38] font-body-lit">
                  {PROFILE.ui.formMessage[lang]}
                </span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === "hi"
                      ? "संगोष्ठी, व्याख्यान या अकादमिक संवाद हेतु अपना संदेश लिखें..."
                      : "Write your message regarding lectures, seminars, or research..."
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#6B1D2F]/18 px-3.5 py-2.5 text-sm text-[#1F1A17] placeholder:text-[#9A8A7E] focus:outline-none focus:border-[#6B1D2F] focus:ring-2 focus:ring-[#C4963E]/25 font-body-lit resize-none"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] font-body-lit text-sm font-semibold shadow-[0_10px_28px_rgba(107,29,47,0.24)] hover:bg-[#4F1422] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {PROFILE.ui.formSubmit[lang]}
                </button>
                <span className="text-xs text-[#6B5D54] font-body-lit">
                  {PROFILE.ui.formNote[lang]}
                </span>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1F1A17] text-[#EDE3D5] py-10 px-5 sm:px-8 border-t border-[#C4963E]/35">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <div className="font-serif-lit text-base font-semibold text-[#FAF6F0]">
              {PROFILE.name[lang]}
            </div>
            <p className="font-body-lit text-xs text-[#C7B7A5]">
              {PROFILE.ui.footerRights[lang]}
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs font-body-lit">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[#E9D1A0] hover:text-[#FAF6F0] transition-colors"
            >
              Email
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E9D1A0] hover:text-[#FAF6F0] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              className="text-[#C7B7A5] hover:text-[#FAF6F0] transition-colors"
            >
              {lang === "hi" ? "शीर्ष पर जाएँ ↑" : "Back to top ↑"}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
