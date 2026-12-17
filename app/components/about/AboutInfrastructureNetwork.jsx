'use client';

import Link from 'next/link';
import { MapPin, ShieldCheck, Clock, Wrench, ArrowRight, Radio } from 'lucide-react';

export default function AboutInfrastructureNetwork() {
  const hubs = [
    { num: '01', city: 'Ahmedabad', role: 'Central HQ & Mega Spares Depots', artery: 'S.G. Highway Hub', pin: 'Central Hub' },
    { num: '02', city: 'Vadodara', role: 'Petrochemical & Machinery Depot', artery: 'NH-48 Central Access', pin: 'Central East' },
    { num: '03', city: 'Surat', role: 'South Gujarat Industrial Facility', artery: 'NH-48 Golden Corridor', pin: 'South Hub' },
    { num: '04', city: 'Rajkot', role: 'Saurashtra Mining & Quarry Base', artery: 'NH-27 Highway Link', pin: 'West Hub' },
    { num: '05', city: 'Gandhidham', role: 'Kutch Port Logistics & Haulage', artery: 'Mundra & Kandla Link', pin: 'Kutch Marine' },
    { num: '06', city: 'Mehsana', role: 'North Gujarat Machinery Yard', artery: 'Patan & Banaskantha Link', pin: 'North Hub' },
  ];

  return (
    <section className="relative py-12 sm:py-16 bg-gradient-to-b from-white via-slate-50/50 to-white text-slate-800 overflow-hidden border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#F1B030]/50 text-[#0B2545] text-xs font-mono font-bold tracking-wider uppercase mb-3 shadow-sm">
            <Radio className="w-3.5 h-3.5 text-[#F1B030] animate-pulse" />
            <span>STATEWIDE REACH // 6 REGIONAL INFRASTRUCTURE HUBS</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight text-[#0B2545] leading-tight mb-3">
            Statewide Presence. <span className="text-[#F1B030]">Guaranteed Field Response</span>.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Strategically stationed along NH-47, NH-48, NH-53, and NH-27, our network of regional depots ensures emergency spares and certified flying-squad mechanics reach any site in Gujarat within hours.
          </p>
        </div>

        {/* GUJARAT HIGHWAY TRANSIT ROUTE (Interconnected Arterial Spine - Zero Card Boxes) */}
        <div className="mb-16 pb-12 border-b border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 block mb-0.5">
                GUJARAT ARTERIAL CORRIDORS
              </span>
              <h3 className="text-lg font-heading font-bold uppercase text-[#0B2545]">
                Continuous Highway Depot Network
              </h3>
            </div>
            <Link
              href="/branches"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B2545] text-[#F1B030] text-xs font-heading font-bold uppercase tracking-wider hover:bg-[#123660] transition-colors shadow-sm self-start sm:self-auto"
            >
              <span>Locate Nearest Branch &amp; GPS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Sequential Highway Nodes Flow */}
          <div className="relative">
            {/* Highway Line Bar on Desktop */}
            <div className="hidden lg:block absolute top-7 left-8 right-8 h-1 bg-gradient-to-r from-amber-300 via-[#F1B030] to-blue-300 -z-0 rounded-full" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
              {hubs.map((h) => (
                <div key={h.city} className="flex flex-col items-center text-center space-y-1.5">
                  {/* Highway Marker Node */}
                  <div className="w-14 h-14 rounded-full bg-white border-2 border-[#F1B030] shadow-md flex items-center justify-center font-mono font-bold text-xs text-[#0B2545] group hover:scale-110 transition-transform">
                    <MapPin className="w-5 h-5 text-[#0B2545] group-hover:text-[#F1B030] transition-colors" />
                  </div>

                  <span className="text-[10px] font-mono font-bold text-amber-800 uppercase block pt-1">
                    {`${h.num} // ${h.pin}`}
                  </span>

                  <h4 className="text-sm font-heading font-bold uppercase text-[#0B2545] leading-tight">
                    {h.city}
                  </h4>

                  <p className="text-[11px] text-slate-500 font-medium leading-tight">
                    {h.role}
                  </p>

                  <span className="text-[10px] font-mono text-slate-400">
                    {h.artery}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TELEMETRY METRIC STRIP (Authoritative High-Impact Stats - Zero Card Grids) */}
        <div className="pt-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {/* Stat 1 */}
            <div className="pt-4 md:pt-0 md:px-6 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-800 uppercase">
                <Clock className="w-4 h-4 text-[#F1B030]" />
                <span>RAPID SLA WINDOW</span>
              </div>
              <div className="text-3xl sm:text-4xl font-heading font-bold text-[#0B2545] tracking-tight">
                &lt; 4 HOURS
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal max-w-xs mx-auto">
                Guaranteed mobile diagnostic workshop dispatch to quarry and mining sites along Golden Corridor expressways.
              </p>
            </div>

            {/* Stat 2 */}
            <div className="pt-6 md:pt-0 md:px-6 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-800 uppercase">
                <ShieldCheck className="w-4 h-4 text-[#F1B030]" />
                <span>PARTS AVAILABILITY</span>
              </div>
              <div className="text-3xl sm:text-4xl font-heading font-bold text-[#0B2545] tracking-tight">
                12,000+ SKUs
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal max-w-xs mx-auto">
                Barcoded genuine OEM spares maintained in central inventory for instant field handover with zero downtime.
              </p>
            </div>

            {/* Stat 3 */}
            <div className="pt-6 md:pt-0 md:px-6 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-800 uppercase">
                <Wrench className="w-4 h-4 text-[#F1B030]" />
                <span>QUALITY BENCHMARK</span>
              </div>
              <div className="text-3xl sm:text-4xl font-heading font-bold text-[#0B2545] tracking-tight">
                ISO 9001:2015
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal max-w-xs mx-auto">
                Certified transmission dyno rebuilds, hydraulic cylinder re-machining, and Mobil ServSM oil laboratory testing.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
