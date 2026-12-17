'use client';

import Link from 'next/link';
import { ArrowRight, Phone, Sparkles, ShieldCheck, MapPin } from 'lucide-react';

export default function AboutExecutiveCTA() {

  return (
    <section className="relative py-16 sm:py-20 bg-gradient-to-br from-amber-50/60 via-white to-slate-50 text-slate-800 overflow-hidden border-t border-amber-200/50">
      {/* Delicate background illumination */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#F1B030]/50 text-[#0B2545] text-xs font-mono font-bold tracking-wider uppercase mb-5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#F1B030]" />
          <span>DIRECT DIRECTORATE CONSULTATION</span>
        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight text-[#0B2545] leading-tight mb-4">
          Partner with Gujarat’s Most Trusted <br className="hidden sm:inline" />
          <span className="text-[#F1B030]">Machinery &amp; Industrial Partner</span>.
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto mb-8">
          Whether planning Komatsu heavy excavator fleet additions, Mobil lubricant bulk supply, Propel rock crushing plant installations, or 60-Ton clean EV mining haulage — our directors and technical teams are ready.
        </p>

        {/* Action Cluster - Pill-shaped buttons (Zero Boxes!) */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <Link
            href="/contact"
            className="bg-[#F1B030] hover:bg-[#ffc658] text-[#0B2545] px-8 sm:px-9 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2.5 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Request Executive Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="tel:+919824024444"
            className="bg-white hover:bg-slate-50 border border-slate-300 text-[#0B2545] px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <Phone className="w-4 h-4 text-[#F1B030]" />
            <span>Call +91 98240 24444</span>
          </a>
        </div>

        {/* Verification Guarantee Seals */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-500 pt-6 border-t border-slate-200/60">
          <span className="flex items-center gap-1.5 font-semibold text-[#0B2545]">
            <ShieldCheck className="w-4 h-4 text-[#F1B030]" />
            ISO 9001:2015 Certified
          </span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-1.5 font-semibold text-[#0B2545]">
            <MapPin className="w-4 h-4 text-[#F1B030]" />
            6 Regional Gujarat Depots
          </span>
          <span className="text-slate-300">•</span>
          <span>Ahmedabad HQ: S.G. Highway</span>
        </div>

      </div>
    </section>
  );
}
