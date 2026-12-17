"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useCompany } from "../../context/CompanyContext";

export default function WhatWeDeliver() {
  const { currentCompany } = useCompany();
  const services = currentCompany.services || [];

  // Track active discipline (defaults to first)
  const [activeIndex, setActiveIndex] = useState(0);

  const safeActiveIndex = activeIndex < services.length ? activeIndex : 0;

  return (
    <section className="py-24 sm:py-32 bg-white text-slate-900 relative overflow-hidden border-b border-slate-200 select-none">
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-sky-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-2 border-slate-900 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-[#D97706] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{`${currentCompany.shortName} // INDUSTRIAL CAPABILITIES`}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-bold uppercase tracking-tight text-[#07131D] leading-none">
              Engineered <span className="text-[#D97706]">Solutions</span>
            </h2>
          </div>

          <p className="text-slate-500 text-xs sm:text-sm font-normal max-w-sm md:text-right leading-relaxed">
            Select any capability below to explore verified OEM technical specifications and machinery performance data.
          </p>
        </div>

        <div className="divide-y divide-slate-200/90 border-b border-slate-200/90">
          {services.map((item, idx) => {
            const isExpanded = safeActiveIndex === idx;
            return (
              <div key={`${currentCompany.id}-${item.id || idx}`} className="transition-colors duration-300">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="w-full py-6 sm:py-8 flex items-center justify-between gap-6 text-left group cursor-pointer focus:outline-none"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span
                      className={`text-sm sm:text-base font-mono font-bold tracking-widest transition-colors duration-300 ${
                        isExpanded ? "text-[#D97706]" : "text-slate-400 group-hover:text-slate-600"
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#D97706] block mb-0.5">{item.category}</span>
                      <h3
                        className={`text-lg sm:text-2xl md:text-3xl font-heading font-bold uppercase tracking-tight transition-colors duration-300 ${
                          isExpanded ? "text-[#07131D]" : "text-slate-600 group-hover:text-slate-900"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`px-4 py-2 rounded-full border text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 shrink-0 flex items-center gap-2 ${
                      isExpanded
                        ? "border-[#0B2545] bg-[#0B2545] text-white shadow-md"
                        : "border-slate-200 text-slate-500 group-hover:border-slate-400 group-hover:text-slate-800"
                    }`}
                  >
                    <span className="hidden sm:inline">{isExpanded ? "Active Specs" : "View Specs"}</span>
                    <ArrowUpRight
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        isExpanded ? "rotate-90 text-[#F1B030]" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 sm:pb-12 pt-2">
                        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14">
                          <div className="w-full lg:w-5/12 relative aspect-[16/10] rounded-md overflow-hidden shadow-xl bg-slate-900 shrink-0">
                            <Image
                              src={item.image || "/images/s1.jpg"}
                              alt={item.title || "Equipment Preview"}
                              fill
                              className="object-cover"
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                            <div className="absolute bottom-4 left-4 right-4 text-white">
                              <span className="text-[10px] font-mono font-bold tracking-widest uppercase bg-[#0B2545]/90 px-3 py-1 rounded-full backdrop-blur-md inline-block mb-1">
                                {item.company || currentCompany.name}
                              </span>
                              <span className="block text-base sm:text-lg font-heading font-bold uppercase drop-shadow">{item.title}</span>
                            </div>
                          </div>

                          <div className="w-full lg:w-7/12 space-y-5">
                            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">{item.desc}</p>

                            {item.specs && item.specs.length > 0 && (
                              <div className="py-4 border-y border-slate-200">
                                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block mb-3">
                                  CERTIFIED OEM TECHNICAL PARAMETERS
                                </span>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                  {item.specs.map((sp, sIdx) => (
                                    <div key={sIdx} className="border-l-2 border-[#D97706] pl-3">
                                      <span className="text-[10px] font-mono uppercase text-slate-400 block truncate">{sp.label}</span>
                                      <span className="text-xs sm:text-sm font-heading font-bold text-[#0B2545] block mt-0.5 truncate">
                                        {sp.value}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                              {item.offerings && (
                                <div className="flex flex-wrap items-center gap-2">
                                  {item.offerings.map((off, oIdx) => (
                                    <span
                                      key={oIdx}
                                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706]" />
                                      <span>{off}</span>
                                    </span>
                                  ))}
                                </div>
                              )}

                              <div className="flex items-center gap-4">
                                <Link
                                  href={item.href || "/services"}
                                  className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#1A4A75] text-white px-6 py-2.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider transition-all shadow hover:-translate-y-0.5"
                                >
                                  <span>View Catalog</span>
                                  <ArrowRight className="w-4 h-4 text-[#F1B030]" />
                                </Link>

                                <Link
                                  href="/contact"
                                  className="text-xs font-heading font-bold uppercase tracking-wider text-slate-600 hover:text-[#D97706] transition-colors"
                                >
                                  Request Quote &rarr;
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
