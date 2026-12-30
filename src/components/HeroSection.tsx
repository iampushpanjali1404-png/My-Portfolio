"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, Feather, FileText, Mail } from "lucide-react";
import { Lang, PROFILE } from "@/data/profile";
import TiltCard3D from "./TiltCard3D";

const LiteraryScene3D = dynamic(() => import("./LiteraryScene3D"), {
  ssr: false,
});

interface HeroSectionProps {
  lang: Lang;
  onOpenCv: () => void;
}

export default function HeroSection({ lang, onOpenCv }: HeroSectionProps) {
  const quote = PROFILE.quote[lang];

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Interactive Three.js 3D Literary Background */}
      <LiteraryScene3D />

      {/* Gentle readability veil on left side so Devanagari typography stays razor sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAF6F0]/90 via-[#FAF6F0]/65 to-[#FAF6F0]/20 lg:from-[#FAF6F0]/92 lg:via-[#FAF6F0]/55 lg:to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFDF9]/90 border border-[#C4963E]/45 backdrop-blur-sm shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#6B1D2F]" />
              <span className="font-body-lit text-xs sm:text-sm font-medium text-[#6B1D2F]">
                {PROFILE.role[lang]}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="space-y-2.5"
            >
              <p className="font-serif-lit text-base sm:text-lg text-[#8B6A2B] font-medium">
                {PROFILE.heroGreeting[lang]}
              </p>
              <h1
                className={`${
                  lang === "hi"
                    ? "font-display-hi text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.16]"
                    : "font-serif-en-display text-4xl sm:text-6xl lg:text-[4.2rem] font-semibold leading-[1.08] tracking-tight"
                } text-[#1F1A17]`}
              >
                {PROFILE.name[lang]}
              </h1>
              <p className="font-serif-lit text-lg sm:text-2xl text-[#6B1D2F] font-medium">
                {PROFILE.heroTagline[lang]}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="font-body-lit text-sm sm:text-base text-[#4A3F38] leading-relaxed max-w-2xl"
            >
              {PROFILE.heroDescription[lang]}
            </motion.p>

            {/* Nida Fazli Signature Couplet Plaque */}
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="max-w-xl rounded-2xl border border-[#C4963E]/40 bg-[#FFFDF9]/82 backdrop-blur-md px-5 py-4 shadow-[0_12px_32px_rgba(107,29,47,0.07)] relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#6B1D2F] via-[#C4963E] to-[#6B1D2F]"
              />
              <div className="flex items-start gap-3">
                <Feather className="w-4 h-4 text-[#C4963E] shrink-0 mt-1" />
                <div className="space-y-1.5 min-w-0">
                  <div
                    className={`${
                      lang === "hi"
                        ? "font-serif-lit text-base sm:text-lg"
                        : "font-serif-en-display italic text-lg sm:text-xl"
                    } text-[#1F1A17] leading-snug`}
                  >
                    {quote.lines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <cite className="not-italic text-xs font-semibold text-[#6B1D2F]">
                      {quote.author}
                    </cite>
                    <span className="text-xs text-[#6B5D54] italic hidden sm:inline">
                      {lang === "hi"
                        ? "“My voice alone is the veil…”"
                        : "“मेरी आवाज़ ही पर्दा है…”"}
                    </span>
                  </div>
                </div>
              </div>
            </motion.blockquote>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#journey"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] font-body-lit text-sm font-semibold shadow-[0_10px_28px_rgba(107,29,47,0.28)] hover:bg-[#4F1422] hover:-translate-y-0.5 transition-all"
              >
                {PROFILE.ui.exploreJourney[lang]}
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFFDF9]/92 border border-[#C4963E]/60 text-[#6B1D2F] font-body-lit text-sm font-semibold hover:bg-[#F7EFE2] hover:-translate-y-0.5 transition-all backdrop-blur-sm cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#C4963E]" />
                {PROFILE.ui.viewCv[lang]}
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFFDF9]/90 border border-[#6B1D2F]/25 text-[#1F1A17] font-body-lit text-sm font-semibold hover:border-[#C4963E] hover:text-[#6B1D2F] hover:-translate-y-0.5 transition-all backdrop-blur-sm"
              >
                <Mail className="w-4 h-4 text-[#6B1D2F]" />
                {PROFILE.ui.connect[lang]}
              </a>
            </motion.div>

            <p className="font-body-lit text-xs text-[#7B6B5F] flex items-center gap-2 pt-1">
              <span className="inline-block w-6 h-[1px] bg-[#C4963E]" />
              {PROFILE.ui.scrollHint[lang]}
            </p>
          </div>

          {/* Right Column: Polished JNU Convention Centre Portrait inside 3D Heirloom Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <TiltCard3D
              intensity={8}
              className="w-full max-w-[360px] sm:max-w-[390px] rounded-[2rem] p-3.5 bg-[#FFFDF9]/90 backdrop-blur-md border border-[#C4963E]/45 heirloom-glow"
            >
              {/* Subtle inner archival frame */}
              <div className="relative rounded-[1.5rem] overflow-hidden border border-[#6B1D2F]/18 aspect-[3/4] bg-[#EFE6D8]">
                <img
                  src={PROFILE.heroImage}
                  alt="Pushpanjali Kumari (पुष्पांजलि कुमारी) — Assistant Professor of Hindi, JNU Convention Centre"
                  className="w-full h-full object-cover object-[center_32%] transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1F1A17]/70 via-[#1F1A17]/20 to-transparent"
                />
                <div className="absolute bottom-7 left-4 right-4 flex items-end justify-between gap-2 text-[#FAF6F0]">
                  <div className="min-w-0">
                    <div className="font-serif-lit text-sm font-semibold truncate">
                      {lang === "hi" ? "जेएनयू कन्वेंशन सेंटर" : "JNU Convention Centre"}
                    </div>
                    <div className="font-body-lit text-xs text-[#F2DFB4] truncate">
                      {lang === "hi" ? "जवाहरलाल नेहरू विश्वविद्यालय" : "New Delhi · Dept. of Hindi"}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#6B1D2F]/92 border border-[#D8AE58] flex items-center justify-center font-display-hi text-xs text-[#FAF6F0] shrink-0 shadow-md">
                    हिंदी
                  </div>
                </div>
              </div>

              {/* Floating badge overlapping frame bottom */}
              <div className="translate-z-md -mt-4 mx-auto w-fit px-4 py-1.5 rounded-full bg-[#6B1D2F] text-[#FAF6F0] border border-[#D8AE58]/80 shadow-lg flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D8AE58]" />
                <span className="font-body-lit text-xs font-medium whitespace-nowrap">
                  {lang === "hi" ? "HPSC चयनित · UGC-NET JRF" : "HPSC Selected · UGC-NET JRF"}
                </span>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>

        {/* Highlight Stats Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {PROFILE.stats.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#FFFDF9]/85 backdrop-blur-sm border border-[#6B1D2F]/14 px-5 py-4 shadow-[0_8px_24px_rgba(31,26,23,0.04)] hover:border-[#C4963E]/60 transition-colors"
            >
              <div className="font-display-hi text-2xl sm:text-3xl text-[#6B1D2F] leading-none">
                {item.value[lang]}
              </div>
              <div className="font-body-lit text-xs text-[#5C5048] mt-1.5 leading-snug">
                {item.label[lang]}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
