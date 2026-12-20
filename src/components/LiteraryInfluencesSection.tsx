"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookHeart, Quote, RotateCw } from "lucide-react";
import { InfluenceCategory, Lang, PROFILE } from "@/data/profile";

interface LiteraryInfluencesSectionProps {
  lang: Lang;
}

type FilterKey = "all" | InfluenceCategory;

export default function LiteraryInfluencesSection({
  lang,
}: LiteraryInfluencesSectionProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const items =
    filter === "all"
      ? PROFILE.influences
      : PROFILE.influences.filter((item) => item.category === filter);

  const filterKeys: FilterKey[] = [
    "all",
    "contemporary",
    "modernist",
    "classical",
  ];

  return (
    <section
      id="influences"
      className="relative py-20 sm:py-24 border-t border-[#6B1D2F]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-9">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="ornament-line text-xs font-semibold uppercase tracking-widest text-[#6B1D2F] font-body-lit">
            <span>{PROFILE.ui.influencesEyebrow[lang]}</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-semibold text-[#1F1A17] ${
              lang === "hi" ? "font-display-hi" : "font-serif-en-display"
            }`}
          >
            {PROFILE.ui.influencesTitle[lang]}
          </h2>
          <p className="font-body-lit text-xs sm:text-sm text-[#6B5D54]">
            {PROFILE.ui.influencesHint[lang]}
          </p>
        </div>

        {/* Era / Tradition Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {filterKeys.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium font-body-lit border transition-all cursor-pointer ${
                  active
                    ? "bg-[#6B1D2F] text-[#FAF6F0] border-[#6B1D2F] shadow-sm"
                    : "bg-[#FFFDF9] text-[#4A3F38] border-[#6B1D2F]/18 hover:border-[#C4963E] hover:text-[#6B1D2F]"
                }`}
              >
                {PROFILE.ui.influenceFilters[key][lang]}
              </button>
            );
          })}
        </div>

        {/* 4x4 Interactive 3D Flip Canon Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => {
              const isFlipped = !!flippedIds[item.id];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                  className="perspective-stage h-[290px]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFlip(item.id)}
                    aria-pressed={isFlipped}
                    className={`relative w-full h-full text-left preserve-3d transition-transform duration-700 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] rounded-2xl ${
                      isFlipped ? "rotate-y-180" : ""
                    }`}
                  >
                    {/* Front Face: Author + Authentic Quote */}
                    <div className="absolute inset-0 backface-hidden rounded-2xl bg-[#FFFDF9] border border-[#C4963E]/45 p-5 shadow-[0_12px_30px_rgba(31,26,23,0.05)] flex flex-col justify-between overflow-hidden hover:border-[#6B1D2F]/45 transition-colors">
                      <div
                        aria-hidden="true"
                        className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#C4963E]/12"
                      />
                      <div className="space-y-2.5 relative z-10 min-h-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#6B1D2F]/8 border border-[#6B1D2F]/15 text-[11px] font-semibold text-[#6B1D2F] font-body-lit truncate">
                            <BookHeart className="w-3 h-3 text-[#C4963E] shrink-0" />
                            <span className="truncate">{item.tag[lang]}</span>
                          </span>
                          <RotateCw className="w-3.5 h-3.5 text-[#9B8878] shrink-0" />
                        </div>

                        <div>
                          <div className="font-body-lit text-[11px] uppercase tracking-wider text-[#8B6A2B] font-semibold">
                            {item.era[lang]}
                          </div>
                          <h3 className="font-display-hi text-xl sm:text-[1.35rem] text-[#1F1A17] leading-snug mt-0.5">
                            {item.author[lang]}
                          </h3>
                        </div>

                        <div className="flex items-start gap-1.5 pt-0.5">
                          <Quote className="w-3.5 h-3.5 text-[#C4963E] shrink-0 mt-1" />
                          <p
                            className={`${
                              lang === "hi"
                                ? "font-serif-lit text-[13.5px]"
                                : "font-serif-en-display italic text-[15px]"
                            } text-[#4B1A26] leading-relaxed line-clamp-4`}
                          >
                            {item.quote[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-[#6B1D2F]/10 flex items-center justify-between text-[11px] font-body-lit text-[#6B5D54] relative z-10">
                        <span>{item.frontSubtitle[lang]}</span>
                        <span className="text-[#6B1D2F] font-semibold">↻</span>
                      </div>
                    </div>

                    {/* Back Face: First-person reflection + full quote */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-[#6B1D2F] text-[#FAF6F0] border border-[#D8AE58]/60 p-5 shadow-[0_18px_38px_rgba(107,29,47,0.22)] flex flex-col justify-between overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-[#D8AE58]/15 blur-xl"
                      />
                      <div className="space-y-2.5 relative z-10">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-lit text-sm font-semibold text-[#F2DFB4] truncate">
                            {item.author[lang]}
                          </span>
                          <span className="text-[11px] text-[#F2DFB4]/80 font-body-lit shrink-0">
                            {lang === "hi" ? "मेरा चिंतन" : "My Note"}
                          </span>
                        </div>
                        <p className="font-body-lit text-xs sm:text-[13px] text-[#FAF6F0]/95 leading-relaxed">
                          {item.reflection[lang]}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#FAF6F0]/15 flex items-center justify-between text-[11px] font-body-lit text-[#F2DFB4]/85 relative z-10">
                        <span>{lang === "hi" ? "वापस पलटें" : "Flip back"}</span>
                        <RotateCw className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
