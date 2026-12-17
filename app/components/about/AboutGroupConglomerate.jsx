'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, ArrowUpRight, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';

export default function AboutGroupConglomerate() {
  const [activeDivision, setActiveDivision] = useState(0);

  const divisions = [
    {
      num: '01',
      id: 'aims-sales',
      name: 'AIMS Sales & Services Pvt. Ltd.',
      role: 'Heavy Earthmoving & Hydraulic Mining Machinery',
      badge: 'KOMATSU & L&T AUTHORIZED DEALERSHIP',
      image: '/images/s2.jpg',
      stat: '450+',
      statLabel: 'Active Mining Fleets',
      desc: 'The foundational machinery dealership delivering world-class Komatsu hydraulic excavators, L&T road construction machinery, factory-warranted spare parts, and on-site emergency maintenance across Gujarat.',
      highlights: [
        'Komatsu PC71 to PC450 Heavy Excavator Range',
        '12,000+ Barcoded Factory Genuine OEM SKUs',
        '< 4-Hour Rapid Breakdown Flying Squads Along Corridors',
        'KOMTRAX Satellite Machine Telemetry & Remote Diagnostics',
      ],
      link: '/services#komatsu',
    },
    {
      num: '02',
      id: 'aims-corp',
      name: 'AIMS Corporation',
      role: 'Industrial Synthetics & Tribology Engineering',
      badge: 'EXXONMOBIL DIRECT DISTRIBUTOR',
      image: '/images/s4.jpg',
      stat: '100%',
      statLabel: 'Mobil Certified Purity',
      desc: 'Direct statewide distributor of ExxonMobil synthetic industrial lubricants, Mobil Delvac heavy-duty engine oils, and Mobil ServSM predictive laboratory oil diagnostic testing to maximize mechanical uptime.',
      highlights: [
        'Mobil Delvac Heavy-Duty Commercial Engine Lubricants',
        'Mobil ServSM Spectrographic Wear Particle Testing Lab',
        'Direct On-Site Bulk Tanker Fleet Logistics',
        'Extended Oil Drain Interval (ODI) Lubrication Surveys',
      ],
      link: '/services#exxonmobil',
    },
    {
      num: '03',
      id: 'aeon-infra',
      name: 'AEON Infra Solutions',
      role: 'Aggregate Processing, OTR Tyres & Clean EV Haulage',
      badge: 'PROPEL & ASCENSO ALLIANCES',
      image: '/images/s6.jpg',
      stat: '60-Ton',
      statLabel: 'Clean EV Haulers',
      desc: 'Pioneering future-ready quarrying and decarbonized material handling with Propel high-capacity rock crushing plants, severe-duty ASCENSO mining tyres, and 60-Ton PROPEL EV heavy commercial haulers.',
      highlights: [
        'Propel 150 to 550 TPH Stationary & Mobile Rock Crushers',
        'ASCENSO Severe-Duty Radial & Bias OTR Mining Tyres',
        'PROPEL EV 60-Ton Battery Electric Heavy Mining Trucks',
        'Complete Sand Washing & Aggregate Beneficiation Circuits',
      ],
      link: '/services#propel-ev',
    },
  ];

  const sectors = [
    { title: 'Mining Excavators', oem: 'Komatsu India', tag: 'PC71 to PC450' },
    { title: 'Road Machinery', oem: 'Larsen & Toubro', tag: 'Compaction & Rollers' },
    { title: 'Industrial Fluids', oem: 'ExxonMobil', tag: 'Mobil Delvac & DTE' },
    { title: 'Rock & Sand Crushing', oem: 'Propel Industries', tag: '150-550 TPH Jaw/Cone' },
    { title: 'Severe OTR Mobility', oem: 'ASCENSO Tyres', tag: 'Hauler & Wheel Loaders' },
    { title: 'Clean Decarbonization', oem: 'PROPEL EV', tag: '60T Electric Dumpers' },
  ];

  const current = divisions[activeDivision];

  return (
    <section id="alliances" className="relative py-12 sm:py-16 bg-white text-slate-800 overflow-hidden border-b border-slate-100 scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#F1B030]/50 text-[#0B2545] text-xs font-mono font-bold tracking-wider uppercase mb-3 shadow-sm">
            <Building2 className="w-3.5 h-3.5 text-[#F1B030]" />
            <span>HOLDING ARCHITECTURE // THREE OPERATING DIVISIONS</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight text-[#0B2545] leading-tight mb-3">
            The <span className="text-[#F1B030]">AIMS Group</span> Conglomerate.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Three specialized corporate divisions unified under AIMS Group promoter leadership to deliver end-to-end reliability for Gujarat’s mines, ports, and infrastructure corridors.
          </p>
        </div>

        {/* DIVISION SELECTOR TABS (Architectural Pill Deck - Zero Boxes) */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-10 scrollbar-none no-scrollbar">
          {divisions.map((div, idx) => {
            const isActive = activeDivision === idx;

            return (
              <button
                key={div.id}
                type="button"
                onClick={() => setActiveDivision(idx)}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-[#0B2545] text-[#F1B030] shadow-md ring-2 ring-[#F1B030]/50'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                <span className="font-mono text-[11px] opacity-75">{div.num}.</span>
                <span>{div.name.split(' ')[0]} {div.name.split(' ')[1] || ''}</span>
              </button>
            );
          })}
        </div>

        {/* INTERACTIVE DIVISION CANVAS (Asymmetric Editorial Horizon) */}
        <div className="mb-16 pb-12 border-b border-slate-200/80">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12"
            >
              {/* Circular Vignette Showcase */}
              <div className="relative shrink-0 text-center">
                <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-white ring-8 ring-amber-100/80 shadow-2xl mx-auto">
                  <Image
                    src={current.image}
                    alt={current.name}
                    fill
                    sizes="(max-width: 640px) 176px, 224px"
                    className="object-cover"
                  />
                </div>
                {/* Stat Pill */}
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0B2545] text-[#F1B030] text-xs font-mono font-bold shadow-lg mt-3">
                  <Sparkles className="w-3 h-3 text-[#F1B030]" />
                  <span>{current.stat} {current.statLabel}</span>
                </div>
              </div>

              {/* Division Narrative & Deliverables */}
              <div className="flex-1 text-center lg:text-left space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-[11px] font-mono font-bold tracking-wider uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F1B030]" />
                  <span>{current.badge}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-heading font-bold uppercase text-[#0B2545] tracking-tight">
                  {current.name}
                </h3>

                <p className="text-xs sm:text-sm font-mono text-slate-400">
                  {current.role}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto lg:mx-0">
                  {current.desc}
                </p>

                {/* Highlights List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 max-w-xl mx-auto lg:mx-0 text-left">
                  {current.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F1B030] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Action Link Pill */}
                <div className="pt-3">
                  <Link
                    href={current.link}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B2545] hover:bg-[#123660] text-[#F1B030] text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-md group"
                  >
                    <span>Explore Machinery &amp; Technical Specs</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* INDUSTRIAL COVERAGE // SIX SPECIALIZED OPERATIONAL SECTORS (Flowing Capsule Rail) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 block mb-1">
                INDUSTRIAL SPECTRUM
              </span>
              <h3 className="text-base sm:text-lg font-heading font-bold uppercase text-[#0B2545]">
                Six Specialized Operational Sectors
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Statewide Industrial Concessions
            </span>
          </div>

          {/* Capsule Rail (Zero Box Grids!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sectors.map((s, idx) => (
              <div
                key={s.title}
                className="flex items-center gap-3 py-2.5 px-3 rounded-full bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-amber-50 border border-[#F1B030]/50 flex items-center justify-center font-mono font-bold text-xs text-[#0B2545] shrink-0">
                  0{idx + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-heading font-bold uppercase text-[#0B2545] truncate">
                    {s.title}
                  </h4>
                  <p className="text-[10px] font-mono text-slate-500 truncate">
                    {s.oem} • {s.tag}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
