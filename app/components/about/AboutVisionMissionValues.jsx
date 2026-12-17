'use client';

import { Compass, ShieldCheck, Award, Users, Lightbulb } from 'lucide-react';

export default function AboutVisionMissionValues() {
  const missionSteps = [
    {
      step: '01',
      title: 'Customer Priority',
      desc: 'Positioning fleet owners and quarry operators at the center of rapid on-site dispatch.',
    },
    {
      step: '02',
      title: 'Principal Synergy',
      desc: 'Direct Tier-1 alignment with Komatsu, L&T, ExxonMobil, Propel, ASCENSO, and PROPEL EV.',
    },
    {
      step: '03',
      title: 'Uptime Reliability',
      desc: 'Enforcing a < 4h emergency breakdown SLA with 12,000+ barcoded OEM spares.',
    },
    {
      step: '04',
      title: 'Clean Haulage',
      desc: 'Leading quarry decarbonization with 60-Ton battery electric zero-emission dump trucks.',
    },
    {
      step: '05',
      title: 'ISO 9001 Safety',
      desc: 'Dyno test benches and Mobil ServSM oil testing operating under zero-defect safety protocols.',
    },
  ];

  const values = [
    {
      code: 'VAL-01',
      title: 'Integrity',
      label: 'Zero Gray-Market Tolerance',
      detail: 'Serial-tracked OEM chain-of-custody, transparent commercial warranties, and complete metallurgy verification on every single spare part.',
      icon: ShieldCheck,
      color: 'text-amber-800 bg-amber-50 border-amber-200',
    },
    {
      code: 'VAL-02',
      title: 'Excellence',
      label: 'Precision Blueprint Standards',
      detail: 'Automated hydraulic dyno testing, spectrographic fluid analysis, and ISO 9001:2015 workshop tolerances ensuring prolonged equipment longevity.',
      icon: Award,
      color: 'text-blue-900 bg-blue-50 border-blue-200',
    },
    {
      code: 'VAL-03',
      title: 'Collaboration',
      label: 'Decades of Principal Trust',
      detail: 'Deep, enduring relationships with global manufacturers and statewide partnerships across Gujarat’s infrastructure, port, and quarry operators.',
      icon: Users,
      color: 'text-slate-800 bg-slate-100 border-slate-200',
    },
    {
      code: 'VAL-04',
      title: 'Adaptability',
      label: 'Agile & Sustainable Tech',
      detail: 'Embracing future-ready technologies—from KOMTRAX satellite telemetry to high-capacity Propel crushers and commercial electric mining trucks.',
      icon: Lightbulb,
      color: 'text-emerald-900 bg-emerald-50 border-emerald-200',
    },
  ];

  return (
    <section id="pillars" className="relative py-12 sm:py-16 bg-gradient-to-b from-white via-slate-50/40 to-white text-slate-800 overflow-hidden border-b border-slate-100 scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#F1B030]/50 text-[#0B2545] text-xs font-mono font-bold tracking-wider uppercase mb-3 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-[#F1B030]" />
            <span>ORGANIZATIONAL PURPOSE, CSR &amp; PILLARS // STRATEGIC HORIZON</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight text-[#0B2545] leading-tight mb-3">
            Guided by Purpose. <span className="text-[#F1B030]">Engineered for Uptime</span>.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Our strategic vision and core operating principles benchmark every equipment delivery, maintenance overhaul, and emergency breakdown dispatch across Gujarat.
          </p>
        </div>

        {/* COMPONENT A: THE VISION ARTERIAL STRIP (Wide Editorial Statement) */}
        <div className="relative py-8 sm:py-10 mb-16 border-y border-amber-200/60 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-50 to-white border-2 border-[#F1B030] shadow-md flex items-center justify-center shrink-0">
              <Compass className="w-7 h-7 text-[#0B2545]" />
            </div>

            <div className="text-center sm:text-left flex-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-800 block mb-1">
                CORPORATE VISION // ZERO-DOWNTIME MANDATE
              </span>
              <p className="font-serif italic text-base sm:text-xl text-[#0B2545] leading-relaxed mb-3">
                “To set Gujarat’s undisputed benchmark in heavy equipment productivity, lubrication tribology, and clean zero-emission commercial mobility — guaranteeing operational continuity across all 33 districts.”
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-mono text-slate-500">
                <span>AIMS Group Directorate</span>
                <span className="text-slate-300">•</span>
                <span>Established 1986</span>
              </div>
            </div>
          </div>
        </div>

        {/* COMPONENT B: THE FIVEFOLD STRATEGIC MISSION (Sequential Horizontal Pathway Strip) */}
        <div className="mb-16 pb-12 border-b border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 block mb-1">
                EXECUTION TRAJECTORY
              </span>
              <h3 className="text-lg font-heading font-bold uppercase text-[#0B2545]">
                The Fivefold Strategic Mission
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Continuous 5-Phase Operational Standard
            </span>
          </div>

          {/* Connected Pathway Stream (No Card Box Grid!) */}
          <div className="relative">
            {/* Horizontal Axis Connector on Desktop */}
            <div className="hidden lg:block absolute top-4 left-6 right-6 h-0.5 bg-gradient-to-r from-[#F1B030] via-amber-300 to-[#0B2545]/30 -z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-4 relative z-10">
              {missionSteps.map((item) => (
                <div key={item.step} className="space-y-2">
                  {/* Step Pill Pin */}
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-[#F1B030] shadow-sm flex items-center justify-center font-mono font-bold text-xs text-[#0B2545]">
                    {item.step}
                  </div>

                  <h4 className="text-xs sm:text-sm font-heading font-bold uppercase text-[#0B2545] pt-1">
                    {item.title}
                  </h4>

                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COMPONENT C: FOUR PILLARS OF ORGANIZATIONAL RIGOR (Architectural Quadrant Diamond) */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 block mb-1">
              FOUNDATIONAL BELIEFS
            </span>
            <h3 className="text-lg sm:text-xl font-heading font-bold uppercase text-[#0B2545]">
              Four Pillars of Organizational Rigor
            </h3>
          </div>

          {/* 4 Distinct Quadrants with Custom Color Accents (Zero Card Box / Grid Repetition) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {values.map((val) => {
              const IconComp = val.icon;

              return (
                <div key={val.title} className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center shrink-0 shadow-sm ${val.color}`}>
                    <IconComp className="w-5 h-5" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-amber-700">
                        {val.code}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs font-mono font-medium text-slate-500">
                        {val.label}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-base font-heading font-bold uppercase text-[#0B2545]">
                      {val.title}
                    </h4>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal pt-0.5">
                      {val.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
