"use client";

import { motion } from "framer-motion";
import { BookOpen, Feather, Globe2, Sparkles } from "lucide-react";
import { Lang, PROFILE } from "@/data/profile";
import TiltCard3D from "./TiltCard3D";

interface AboutAndQuoteSectionProps {
  lang: Lang;
}

const ICONS = {
  feather: Feather,
  sparkles: Sparkles,
  book: BookOpen,
};

export default function AboutAndQuoteSection({ lang }: AboutAndQuoteSectionProps) {
  return (
    <section id="about" className="relative py-20 sm:py-28 border-t border-[#6B1D2F]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        {/* Top Split: Layered Study Portraits + Biography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Layered Archival Photos */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-[400px] pb-14 sm:pb-16">
              {/* Decorative brass offset frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -left-4 w-[82%] h-[78%] rounded-[1.75rem] border border-[#C4963E]/55"
              />

              {/* Primary Study Portrait */}
              <TiltCard3D
                intensity={6}
                className="w-[84%] rounded-[1.6rem] p-2.5 bg-[#FFFDF9] border border-[#6B1D2F]/18 shadow-[0_22px_50px_rgba(31,26,23,0.12)]"
              >
                <div className="rounded-[1.2rem] overflow-hidden aspect-[3/4]">
                  <img
                    src={PROFILE.studyImage}
                    alt={lang === "hi" ? "अध्ययन कक्ष में पुष्पांजलि कुमारी" : "Ms. Pushpanjali Kumari in her study"}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>
              </TiltCard3D>

              {/* Overlapping Seminar Close-Up Portrait */}
              <TiltCard3D
                intensity={9}
                className="absolute right-0 bottom-0 w-[52%] rounded-[1.25rem] p-2 bg-[#FFFDF9] border border-[#C4963E]/60 shadow-[0_20px_44px_rgba(107,29,47,0.18)]"
              >
                <div className="rounded-[0.95rem] overflow-hidden aspect-[3/4]">
                  <img
                    src={PROFILE.seminarImage}
                    alt={lang === "hi" ? "साहित्यिक कार्यक्रम में पुष्पांजलि कुमारी" : "Ms. Pushpanjali Kumari at a literary event"}
                    className="w-full h-full object-cover object-[center_16%]"
                  />
                </div>
              </TiltCard3D>
            </div>
          </motion.div>

          {/* Biography Text & Languages */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#6B1D2F] font-body-lit">
                <span className="w-8 h-[1.5px] bg-[#C4963E]" />
                {PROFILE.about.eyebrow[lang]}
              </div>
              <h2
                className={`mt-3 text-3xl sm:text-4xl font-semibold text-[#1F1A17] leading-tight ${
                  lang === "hi" ? "font-display-hi" : "font-serif-en-display"
                }`}
              >
                {PROFILE.about.title[lang]}
              </h2>
            </div>

            <div className="space-y-4 font-body-lit text-sm sm:text-base text-[#4A3F38] leading-relaxed">
              {PROFILE.about.paragraphs[lang].map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Languages Known Card */}
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#6B1D2F]/14 p-5 sm:p-6 shadow-[0_10px_30px_rgba(31,26,23,0.04)] space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#6B1D2F] font-body-lit">
                <Globe2 className="w-4 h-4 text-[#C4963E]" />
                {PROFILE.ui.languagesTitle[lang]}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {PROFILE.languages.map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-body-lit">
                      <span className="font-semibold text-[#1F1A17]">{item.name[lang]}</span>
                      <span className="text-xs text-[#6B5D54]">{item.level[lang]}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#EFE5D7] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: idx * 0.08 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#6B1D2F] to-[#C4963E]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scholarly Focus 3D Cards */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="ornament-line text-xs font-semibold uppercase tracking-widest text-[#6B1D2F] font-body-lit">
              <span>{PROFILE.ui.focusTitle[lang]}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROFILE.focusAreas.map((area, idx) => {
              const Icon = ICONS[area.icon as keyof typeof ICONS] ?? BookOpen;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <TiltCard3D
                    intensity={8}
                    className="h-full rounded-2xl bg-[#FFFDF9] border border-[#6B1D2F]/14 p-6 sm:p-7 shadow-[0_12px_32px_rgba(31,26,23,0.05)] hover:border-[#C4963E]/60 transition-colors"
                  >
                    <div className="translate-z-sm space-y-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#6B1D2F]/8 border border-[#C4963E]/40 flex items-center justify-center text-[#6B1D2F]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif-lit text-xl font-semibold text-[#1F1A17]">
                        {area.title[lang]}
                      </h3>
                      <p className="font-body-lit text-sm text-[#5C5048] leading-relaxed">
                        {area.desc[lang]}
                      </p>
                    </div>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Full-Width Poetic Interlude Banner */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-[#6B1D2F] text-[#FAF6F0] px-6 py-12 sm:px-14 sm:py-14 relative overflow-hidden border border-[#C4963E]/40 shadow-[0_24px_60px_rgba(107,29,47,0.22)] text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[#C4963E]/18 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#D8AE58]/16 blur-3xl"
          />
          <div className="relative z-10 max-w-3xl mx-auto space-y-5">
            <span className="inline-block font-display-hi text-3xl text-[#D8AE58] leading-none">
              “
            </span>
            <p className="font-serif-lit text-xl sm:text-3xl leading-relaxed text-[#FFF8EC]">
              मेरी आवाज़ ही पर्दा है मेरे चेहरे का,
              <br />
              मैं हूँ ख़ामोश जहाँ, मुझको वहाँ से सुनिए।
            </p>
            <p className="font-serif-en-display italic text-base sm:text-xl text-[#F2DFB4]/95">
              “My voice alone is the veil upon my face;
              <br className="sm:hidden" /> where I fall silent, listen to me from there.”
            </p>
            <div className="ornament-line max-w-xs mx-auto pt-1 text-xs uppercase tracking-widest text-[#D8AE58] font-body-lit">
              <span>{lang === "hi" ? "निदा फ़ाज़ली" : "Nida Fazli"}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
