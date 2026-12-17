'use client';

import Image from 'next/image';
import { Users, BookOpen } from 'lucide-react';

export default function AboutBoardOfDirectors() {
  const directors = [
    {
      name: 'Jayesh Kumar Patel',
      role: 'Co-Founder & Director of Operations',
      badge: 'CO-FOUNDER 1986',
      exp: '38+ Years Operations',
      image: '/images/promoter-jayesh-patel.jpg',
      bio: 'Co-founded Amrut Group in 1986. Directs statewide branch operations, central overhaul workshops, Mobil ServSM oil testing, and emergency flying-squad dispatch.',
      focus: ['6 Regional Depots', 'Workshop Rebuilds', 'Parts Logistics'],
    },
    {
      name: 'Apurv Patel',
      role: 'Executive Director',
      badge: 'EQUIPMENT SPECIALIST',
      exp: 'Heavy Earthmoving Authority',
      image: '/images/promoter-apurv-patel.jpg',
      bio: 'Steering Komatsu heavy mining machinery, fleet modernization contracts, major infrastructure commercial accounts, and high-level OEM relationships.',
      focus: ['Mining Accounts', 'OEM Commercial Expansion', 'Client Asset Advisory'],
    },
    {
      name: 'Grathit Patel',
      role: 'Technical Director',
      badge: 'ENGINEERING LEAD',
      exp: 'Precision Mechanical & Clean Tech',
      image: '/images/promoter-grathit-patel.jpg',
      bio: 'Directing technical restorations, precision hydraulic engineering, Propel rock crushing plant setups, and PROPEL EV heavy commercial electric haulage.',
      focus: ['Propel Rock Crushing', 'Hydraulic Dynos', 'Clean EV Mobility'],
    },
    {
      name: 'Rohit Patel',
      role: 'Director of Strategy',
      badge: 'STRATEGIC ADVISORY',
      exp: 'Infrastructure Lead',
      image: null,
      bio: 'Advising on long-term capital expansion, major mining joint ventures, municipal port relationships, and statutory regulatory compliance across Gujarat.',
      focus: ['Strategic Alliances', 'Port Logistics', 'Statutory Compliance'],
    },
  ];

  return (
    <section id="leadership" className="relative py-12 sm:py-16 bg-white text-slate-800 overflow-hidden border-b border-slate-100 scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-[#F1B030]/50 text-[#0B2545] text-xs font-mono font-bold tracking-wider uppercase mb-3 shadow-sm">
            <Users className="w-3.5 h-3.5 text-[#F1B030]" />
            <span>BOARD OF DIRECTORS // EXECUTIVE GOVERNANCE</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight text-[#0B2545] leading-tight mb-3">
            Promoter-Led <span className="text-[#F1B030]">Stewardship</span> &amp; Governance.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Hands-on technical leadership, active board oversight, and four decades of personal commitment driving Gujarat’s most dependable machinery conglomerate.
          </p>
        </div>

        {/* PART A: FOUNDER KAMAL KUMAR PATEL & L&T RIPPLES SPOTLIGHT (Open Architectural Stage) */}
        <div className="mb-16 pb-12 border-b border-slate-200/80">
          <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 p-6 sm:p-8 rounded-md bg-gradient-to-r from-amber-50/70 via-white to-amber-50/70 border border-[#F1B030]/40 shadow-sm">
            
            {/* Cameo & Ripples Thumbnail Cluster */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-white ring-4 ring-[#F1B030]/50 shadow-xl">
                <Image
                  src="/images/promoter-kamal-patel.jpg"
                  alt="Kamal Kumar Patel"
                  fill
                  sizes="(max-width: 640px) 96px, 112px"
                  className="object-cover"
                />
              </div>

              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-white ring-2 ring-amber-300 shadow-md">
                <Image
                  src="/images/lt-ripples-feature.jpg"
                  alt="L&T Ripples Feature"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Founder Biography & Citation */}
            <div className="flex-1 text-center lg:text-left space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white border border-[#F1B030]/60 text-amber-900 text-[10px] font-mono font-bold tracking-wider uppercase">
                <BookOpen className="w-3 h-3 text-[#F1B030]" />
                <span>FEATURED IN LARSEN &amp; TOUBRO RIPPLES (DECEMBER 2021)</span>
              </div>

              <h3 className="text-lg sm:text-xl font-heading font-bold uppercase text-[#0B2545]">
                Kamal Kumar Patel — Founder &amp; Managing Director
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Visionary co-founder of Amrut Group (1986) and architect of AIMS Group’s direct authorized partnerships with Komatsu and Larsen &amp; Toubro. Formally commended by L&amp;T national leadership in <em className="font-serif">Ripples</em> for 35+ years of customer-centric commitment, ethical governance, and premier machinery sales across Gujarat.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs font-mono text-slate-500">
                <span className="font-semibold text-[#0B2545]">38+ Years Leadership</span>
                <span className="text-slate-300">•</span>
                <span>Komatsu &amp; L&amp;T Alliances</span>
                <span className="text-slate-300">•</span>
                <span>Corporate Strategy</span>
              </div>
            </div>
          </div>
        </div>

        {/* PART B: EXECUTIVE DIRECTORS PROMENADE (Distinct Staggered Horizontal Promenade) */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800 block mb-1">
              ACTIVE BOARD OF DIRECTORS
            </span>
            <h3 className="text-lg sm:text-xl font-heading font-bold uppercase text-[#0B2545]">
              Executive Leadership Directorate
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {directors.map((dir) => (
              <div key={dir.name} className="flex flex-col items-center text-center space-y-3">
                {/* Circular Portrait Cameo */}
                <div className="relative">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white ring-4 ring-amber-100 shadow-xl bg-amber-50 flex items-center justify-center transition-transform hover:scale-105 duration-300">
                    {dir.image ? (
                      <Image
                        src={dir.image}
                        alt={dir.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-mono font-bold text-base text-amber-900">
                        {dir.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                    )}
                  </div>
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#0B2545] text-[#F1B030] text-[9px] font-mono font-bold uppercase whitespace-nowrap shadow-sm">
                    {dir.badge}
                  </span>
                </div>

                {/* Director Name & Title */}
                <div className="pt-1">
                  <h4 className="text-sm sm:text-base font-heading font-bold uppercase text-[#0B2545]">
                    {dir.name}
                  </h4>
                  <p className="text-xs font-mono text-amber-800 font-medium">
                    {dir.role}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    {dir.exp}
                  </p>
                </div>

                {/* Bio & Focus */}
                <p className="text-xs text-slate-600 leading-relaxed font-normal max-w-xs">
                  {dir.bio}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-1 pt-1">
                  {dir.focus.map((f, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-mono font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
