"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Layers, Users, Zap, CheckCircle2, MapPin, PhoneCall, Activity, ChevronRight } from "lucide-react";

const WORKFLOW_STAGES = [
  {
    num: "01",
    stageName: "Automated Ingestion & Smart Routing",
    tagline: "Instant Computerized Ticket & Division Assignment",
    icon: Cpu,
    leadDept: "Digital Operations Desk (Ahmedabad HQ)",
    deliverables: [
      "Instant computerized ticket generation with emergency priority tagging",
      "Direct routing to Komatsu, ExxonMobil, or Propel engineering division desk",
      "Automated SMS & email dispatch confirmation with assigned tracking ID",
    ],
    technicalAction:
      "Our central dispatch platform ingests machine telemetry, breakdown specifications, or bulk fluid requirements and initiates an immediate operational response within minutes.",
  },
  {
    num: "02",
    stageName: "Engineering & Feasibility Evaluation",
    tagline: "Machine Sizing, Viscosity Grading & Duty Cycle Analysis",
    icon: Layers,
    leadDept: "Certified Applications Engineering Group",
    deliverables: [
      "Hydraulic excavator breakout force & bucket-to-material density matching",
      "Mobil Delvac & synthetic fluid viscosity survey based on operating heat",
      "Aggregate crushing flowsheet sizing & M-Sand sieve distribution analysis",
    ],
    technicalAction:
      "Factory-certified engineers evaluate site geology, ambient temperatures, and daily production quotas to recommend the exact OEM specification for maximum uptime.",
  },
  {
    num: "03",
    stageName: "Direct Technical & Commercial Consultation",
    tagline: "Formal Proposal, Genuine Spares Allocation & AMC Roadmap",
    icon: Users,
    leadDept: "Divisional Commercial & Technical Leads",
    deliverables: [
      "Transparent commercial proposal with verified factory OEM pricing",
      "100% genuine barcoded part numbers reserved from central warehouse",
      "Preventive Annual Maintenance Contract (AMC) terms and lifecycle schedule",
    ],
    technicalAction:
      "Your assigned technical manager directly contacts your engineering team with itemized cost schedules, factory warranty terms, and guaranteed dispatch delivery windows.",
  },
  {
    num: "04",
    stageName: "Rapid Field & Spares Mobilization",
    tagline: "Emergency Service Van & Factory Spares Statewide Dispatch",
    icon: Zap,
    leadDept: "Regional Facilities & Sevalia Central Workshop",
    deliverables: [
      "Emergency mobile service van mobilized with on-board hydraulic diagnostic rigs",
      "Immediate dispatch of genuine OEM spare parts from nearest regional depot",
      "Factory-certified service technician arrival on-site across Gujarat corridors",
    ],
    technicalAction:
      "Dispatched rapidly from Ahmedabad HQ, Surat, Rajkot, Vadodara, Bhuj, or the Sevalia Central Overhaul Workshop to reach highway corridors, ports, or quarry pits.",
  },
];

export default function EnquiryExpectations() {
  const [activeStage, setActiveStage] = useState(0);

  const current = WORKFLOW_STAGES[activeStage];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50/70 to-white text-slate-900 relative overflow-hidden border-b border-slate-200/90">
      {/* Precision Blueprint Watermark Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000004_1px,transparent_1px),linear-gradient(to_bottom,#00000004_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-amber-500/[0.03] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blue-600/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-3 font-bold">
              <Activity className="w-3.5 h-3.5 text-[#D97706]" />
              <span>OPERATIONAL EXCELLENCE // 4-STAGE PIPELINE SLA</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight text-[#0B2545] leading-[1.1]">
              Rapid Response Workflow &amp; <br />
              <span className="text-[#D97706]">Turnaround Commitment</span>
            </h2>
          </div>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-md font-normal">
            From initial enquiry logging to rapid emergency site arrival, our structured 4-stage engineering protocol ensures guaranteed
            turnaround benchmarks across all Gujarat industrial districts.
          </p>
        </div>

        {/* Master-Detail Operational Pipeline (Side-by-Side Unified Architecture) */}
        <div className="bg-white border-2 border-slate-200/90 rounded-sm p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#D97706] uppercase tracking-wider block mb-1">
                CONNECTED PROCESS PIPELINE
              </span>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#0B2545] uppercase tracking-tight">
                Operational Turnaround Protocol
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Statewide Dispatch Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Connected Vertical Progress Rail (40%) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-3 relative">
              {/* Connecting background vertical bar (visible on desktop) */}
              <div className="hidden lg:block absolute left-7 top-6 bottom-6 w-0.5 bg-slate-200 -z-0" />

              {WORKFLOW_STAGES.map((stage, idx) => {
                const isSelected = idx === activeStage;
                const Icon = stage.icon;

                return (
                  <button
                    key={stage.num}
                    onClick={() => setActiveStage(idx)}
                    className={`relative z-10 text-left p-4 sm:p-5 rounded-sm border-2 transition-all flex items-start gap-4 group cursor-pointer ${
                      isSelected
                        ? "bg-[#0B2545] text-white border-[#0B2545] shadow-lg ring-2 ring-[#D97706]/40"
                        : "bg-slate-50 hover:bg-white text-slate-800 border-slate-200/90 hover:border-slate-300"
                    }`}
                  >
                    {/* Stage Step Indicator Badge */}
                    <div
                      className={`w-11 h-11 rounded-sm flex items-center justify-center shrink-0 font-heading font-bold text-sm shadow-sm transition-colors ${
                        isSelected
                          ? "bg-[#F1B030] text-[#07131D]"
                          : "bg-white text-[#0B2545] border border-slate-200 group-hover:border-[#D97706]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                            isSelected ? "text-[#F1B030]" : "text-[#D97706]"
                          }`}
                        >
                          STAGE 0{idx + 1}
                        </span>
                      </div>

                      <h4
                        className={`text-sm sm:text-base font-heading font-bold uppercase tracking-tight leading-snug mb-1 truncate ${
                          isSelected ? "text-white" : "text-[#0B2545]"
                        }`}
                      >
                        {stage.stageName}
                      </h4>

                      <p className={`text-xs line-clamp-1 ${isSelected ? "text-slate-200" : "text-slate-500"}`}>{stage.tagline}</p>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 self-center transition-transform ${
                        isSelected
                          ? "text-[#F1B030] translate-x-1"
                          : "text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Live Technical Dossier Card (60%) */}
            <div className="lg:col-span-7 flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-50/90 border border-slate-200/90 rounded-sm p-6 sm:p-8 flex-1 flex flex-col justify-between shadow-xs"
                >
                  <div className="space-y-5">
                    {/* Header: Stage Tag & Responsible Desk */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#D97706]/10 text-[#D97706] text-xs font-mono font-bold border border-[#D97706]/20">
                        <span>STAGE {current.num}</span>
                        <span>•</span>
                        <span>COMMITMENT</span>
                      </div>
                      <div className="text-xs font-mono text-slate-500">
                        DESK: <strong className="text-slate-800">{current.leadDept}</strong>
                      </div>
                    </div>

                    {/* Stage Headline & Technical Description */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#0B2545] uppercase tracking-tight mb-2">
                        {current.stageName}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">{current.technicalAction}</p>
                    </div>

                    {/* Verification Standards Checklist */}
                    <div className="bg-white border border-slate-200/90 rounded-sm p-4 sm:p-5 space-y-2.5">
                      <div className="text-[11px] font-mono font-bold text-[#0B2545] uppercase tracking-wider mb-1">
                        Verified Technical Deliverables:
                      </div>
                      {current.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Regional Gujarat Dispatch Coordination Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center gap-2 text-slate-600 font-sans">
                      <MapPin className="w-4 h-4 text-[#D97706] shrink-0" />
                      <span>
                        Coordinated with <strong>Ahmedabad HQ &amp; Sevalia Workshop</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 font-sans sm:justify-end">
                      <PhoneCall className="w-4 h-4 text-emerald-600 shrink-0" />
                      <a href="tel:+919913478044" className="hover:text-[#0B2545] font-mono font-semibold">
                        Emergency Hotline: +91 99134 78044
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
