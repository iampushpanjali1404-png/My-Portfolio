"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, MapPin } from "lucide-react";
import { Lang, PROFILE } from "@/data/profile";
import TiltCard3D from "./TiltCard3D";

interface JourneyTimelineProps {
  lang: Lang;
}

export default function JourneyTimeline({ lang }: JourneyTimelineProps) {
  return (
    <>
      {/* EXPERIENCE & EDUCATION */}
      <section
        id="journey"
        className="relative py-20 sm:py-28 bg-[#F4ECE0]/70 border-t border-[#6B1D2F]/12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="ornament-line text-xs font-semibold uppercase tracking-widest text-[#6B1D2F] font-body-lit">
              <span>{PROFILE.nav.journey[lang]}</span>
            </div>
            <h2
              className={`text-3xl sm:text-4xl font-semibold text-[#1F1A17] ${
                lang === "hi" ? "font-display-hi" : "font-serif-en-display"
              }`}
            >
              {lang === "hi"
                ? "मेरी शैक्षणिक एवं अध्यापन यात्रा"
                : "My Academic & Teaching Journey"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            {/* Teaching Appointments */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-2 border-b border-[#C4963E]/40">
                <div className="w-10 h-10 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="font-serif-lit text-2xl font-semibold text-[#1F1A17]">
                  {PROFILE.ui.experienceTitle[lang]}
                </h3>
              </div>

              <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-[#6B1D2F] before:via-[#C4963E] before:to-transparent">
                {PROFILE.experience.map((exp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.1 }}
                    className="relative"
                  >
                    <span
                      className={`absolute -left-[25px] top-6 w-3.5 h-3.5 rounded-full border-2 border-[#FAF6F0] ${
                        exp.current ? "bg-[#6B1D2F] ring-4 ring-[#C4963E]/25" : "bg-[#C4963E]"
                      }`}
                    />
                    <TiltCard3D
                      intensity={5}
                      className="rounded-2xl bg-[#FFFDF9] border border-[#6B1D2F]/14 p-5 sm:p-6 shadow-[0_12px_30px_rgba(31,26,23,0.05)]"
                    >
                      <div className="translate-z-sm space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-body-lit text-xs font-semibold text-[#6B1D2F] bg-[#6B1D2F]/8 px-2.5 py-1 rounded-full">
                            {exp.period[lang]}
                          </span>
                          {exp.current && (
                            <span className="font-body-lit text-xs font-semibold text-[#5E4108] bg-[#C4963E]/20 border border-[#C4963E]/45 px-2.5 py-0.5 rounded-full">
                              {PROFILE.ui.currentBadge[lang]}
                            </span>
                          )}
                        </div>
                        <h4 className="font-serif-lit text-lg sm:text-xl font-semibold text-[#1F1A17]">
                          {exp.role[lang]}
                        </h4>
                        <div className="flex items-start gap-2 text-sm text-[#6B1D2F] font-body-lit font-medium">
                          <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#C4963E]" />
                          <span>{exp.institution[lang]}</span>
                        </div>
                        <p className="font-body-lit text-sm text-[#5C5048] leading-relaxed">
                          {exp.note[lang]}
                        </p>

                        {/* Feature the authentic Tigaon College photograph inside current appointment */}
                        {exp.current && (
                          <div className="pt-2">
                            <div className="rounded-xl overflow-hidden border border-[#6B1D2F]/14 aspect-[4/3] bg-[#EFE6D8] group">
                              <img
                                src="/images/tigaon-college.webp"
                                alt={exp.institution[lang]}
                                className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </TiltCard3D>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education Timeline */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-2 border-b border-[#C4963E]/40">
                <div className="w-10 h-10 rounded-xl bg-[#C4963E] text-[#1F1A17] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-serif-lit text-2xl font-semibold text-[#1F1A17]">
                  {PROFILE.ui.educationTitle[lang]}
                </h3>
              </div>

              <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-[#C4963E] before:via-[#6B1D2F] before:to-transparent">
                {PROFILE.education.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.1 }}
                    className="relative"
                  >
                    <span
                      className={`absolute -left-[25px] top-6 w-3.5 h-3.5 rounded-full border-2 border-[#FAF6F0] ${
                        idx === 0 ? "bg-[#6B1D2F] ring-4 ring-[#C4963E]/25" : "bg-[#C4963E]"
                      }`}
                    />
                    <TiltCard3D
                      intensity={5}
                      className="rounded-2xl bg-[#FFFDF9] border border-[#6B1D2F]/14 p-5 sm:p-6 shadow-[0_12px_30px_rgba(31,26,23,0.05)]"
                    >
                      <div className="translate-z-sm space-y-2">
                        <span className="inline-block font-body-lit text-xs font-semibold text-[#6B4D0E] bg-[#C4963E]/18 px-2.5 py-1 rounded-full">
                          {edu.period[lang]}
                        </span>
                        <h4 className="font-serif-lit text-lg sm:text-xl font-semibold text-[#1F1A17]">
                          {edu.degree[lang]}
                        </h4>
                        <p className="font-body-lit text-sm font-medium text-[#6B1D2F]">
                          {edu.institution[lang]}
                        </p>
                        <p className="font-body-lit text-sm text-[#5C5048] leading-relaxed">
                          {edu.detail[lang]}
                        </p>
                      </div>
                    </TiltCard3D>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & COMPETITIVE SELECTIONS */}
      <section
        id="achievements"
        className="relative py-20 sm:py-28 border-t border-[#6B1D2F]/12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="ornament-line text-xs font-semibold uppercase tracking-widest text-[#6B1D2F] font-body-lit">
              <span>{PROFILE.ui.honorsEyebrow[lang]}</span>
            </div>
            <h2
              className={`text-3xl sm:text-4xl font-semibold text-[#1F1A17] ${
                lang === "hi" ? "font-display-hi" : "font-serif-en-display"
              }`}
            >
              {PROFILE.ui.honorsTitle[lang]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROFILE.achievements.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <TiltCard3D
                  intensity={8}
                  className="h-full rounded-2xl bg-[#FFFDF9] border border-[#6B1D2F]/15 overflow-hidden shadow-[0_14px_36px_rgba(31,26,23,0.06)] flex flex-col"
                >
                  {item.image ? (
                    <div className="relative aspect-[4/4.4] overflow-hidden border-b border-[#6B1D2F]/12 bg-[#F2E9DC] group">
                      <img
                        src={item.image}
                        alt={item.title[lang]}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#6B1D2F]/92 text-[#FAF6F0] border border-[#D8AE58]/60 text-xs font-semibold font-body-lit shadow-sm">
                        {item.tag[lang]}
                      </span>
                    </div>
                  ) : (
                    <div className="relative aspect-[4/4.4] bg-gradient-to-br from-[#6B1D2F] via-[#591727] to-[#3C0F1B] flex flex-col items-center justify-center p-6 text-center border-b border-[#C4963E]/40">
                      <div className="w-16 h-16 rounded-full border-2 border-[#D8AE58]/70 bg-[#C4963E]/18 flex items-center justify-center text-[#F2DFB4] mb-3 shadow-lg">
                        <Award className="w-8 h-8" />
                      </div>
                      <div className="font-display-hi text-3xl text-[#FAF6F0] tracking-wide">
                        UGC-NET · JRF
                      </div>
                      <span className="mt-2 px-3 py-0.5 rounded-full bg-[#D8AE58]/20 border border-[#D8AE58]/50 text-[#F6DFAC] text-xs font-medium font-body-lit">
                        {item.tag[lang]}
                      </span>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col gap-2.5 translate-z-sm">
                    <h3 className="font-serif-lit text-xl font-semibold text-[#1F1A17]">
                      {item.title[lang]}
                    </h3>
                    <div className="font-body-lit text-xs font-semibold text-[#6B1D2F]">
                      {item.org[lang]}
                    </div>
                    <p className="font-body-lit text-sm text-[#5C5048] leading-relaxed">
                      {item.desc[lang]}
                    </p>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
