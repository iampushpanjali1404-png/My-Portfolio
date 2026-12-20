"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Printer, X } from "lucide-react";
import { Lang, PROFILE } from "@/data/profile";

interface AcademicCvModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

export default function AcademicCvModal({ open, onClose, lang }: AcademicCvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="cv-modal-backdrop fixed inset-0 z-[110] bg-[#1F1A17]/80 backdrop-blur-md flex items-start justify-center overflow-y-auto p-3 sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lang === "hi" ? "अकादमिक परिचय-पत्र (CV)" : "Academic Curriculum Vitae"}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="cv-printable-sheet w-full max-w-3xl my-4 rounded-2xl bg-[#FFFDF9] text-[#1F1A17] border border-[#C4963E]/55 shadow-2xl overflow-hidden"
          >
            {/* Modal Action Bar (hidden on print) */}
            <div className="no-print flex items-center justify-between gap-3 px-5 py-3.5 bg-[#FAF6F0] border-b border-[#6B1D2F]/14">
              <span className="font-serif-lit text-sm font-semibold text-[#6B1D2F]">
                {lang === "hi" ? "अकादमिक परिचय-पत्र (CV)" : "Academic Curriculum Vitae"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6B1D2F] text-[#FAF6F0] text-xs font-semibold font-body-lit hover:bg-[#4F1422] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  {PROFILE.ui.cvPrint[lang]}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={PROFILE.ui.cvClose[lang]}
                  className="p-1.5 rounded-lg border border-[#6B1D2F]/20 text-[#1F1A17] hover:bg-[#EFE6D8] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Printable CV Document */}
            <div className="p-6 sm:p-10 space-y-6 font-body-lit">
              {/* Header */}
              <div className="border-b-2 border-[#6B1D2F] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="font-display-hi text-2xl sm:text-3xl text-[#1F1A17]">
                    {PROFILE.formalName[lang]}
                  </h2>
                  <p className="text-sm font-semibold text-[#6B1D2F] mt-1">
                    {PROFILE.role[lang]}
                  </p>
                  <p className="text-xs text-[#5C5048] mt-0.5">
                    {PROFILE.currentCollege[lang]}
                  </p>
                </div>
                <div className="text-xs text-[#4A3F38] space-y-0.5 sm:text-right">
                  <div>{PROFILE.email}</div>
                  <div>linkedin.com/in/pushpanjali-singh</div>
                </div>
              </div>

              {/* Research Profile */}
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B1D2F]">
                  {lang === "hi" ? "शोध एवं परिचय" : "Academic Profile"}
                </h3>
                <p className="text-sm text-[#3C312B] leading-relaxed">
                  {PROFILE.heroDescription[lang]}
                </p>
              </div>

              {/* Appointments */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B1D2F]">
                  {PROFILE.ui.experienceTitle[lang]}
                </h3>
                <div className="space-y-3">
                  {PROFILE.experience.map((exp, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:justify-between gap-1 border-l-2 border-[#C4963E] pl-3">
                      <div>
                        <div className="text-sm font-semibold text-[#1F1A17]">{exp.role[lang]}</div>
                        <div className="text-xs text-[#5C5048]">{exp.institution[lang]}</div>
                      </div>
                      <span className="text-xs font-semibold text-[#6B1D2F] shrink-0">
                        {exp.period[lang]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B1D2F]">
                  {PROFILE.ui.educationTitle[lang]}
                </h3>
                <div className="space-y-3">
                  {PROFILE.education.map((edu, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:justify-between gap-1 border-l-2 border-[#C4963E] pl-3">
                      <div>
                        <div className="text-sm font-semibold text-[#1F1A17]">{edu.degree[lang]}</div>
                        <div className="text-xs font-medium text-[#6B1D2F]">{edu.institution[lang]}</div>
                        <div className="text-xs text-[#5C5048] mt-0.5">{edu.detail[lang]}</div>
                      </div>
                      <span className="text-xs font-semibold text-[#6B4D0E] shrink-0">
                        {edu.period[lang]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Competitive Qualifications */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B1D2F]">
                  {PROFILE.ui.honorsTitle[lang]}
                </h3>
                <ul className="space-y-1.5 text-sm text-[#3C312B]">
                  {PROFILE.achievements.map((a, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#C4963E] font-bold">•</span>
                      <span>
                        <strong className="text-[#1F1A17]">{a.title[lang]}</strong> — {a.desc[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Languages */}
              <div className="space-y-1.5 pt-1 border-t border-[#6B1D2F]/14">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B1D2F]">
                  {PROFILE.ui.languagesTitle[lang]}
                </h3>
                <div className="flex flex-wrap gap-3 text-xs text-[#3C312B]">
                  {PROFILE.languages.map((l, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#FAF6F0] border border-[#6B1D2F]/14"
                    >
                      <strong>{l.name[lang]}</strong> ({l.level[lang]})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
