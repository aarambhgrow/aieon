'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, PhoneCall, CheckCircle2 } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export default function CTA({
  badge,
  headline,
  description,
  actionText = 'Request Custom Quotation',
  actionLink = '/contact#quick-enquiry',
}) {
  const { currentCompany } = useCompany();

  const defaultBadge = `${currentCompany.shortName} // EXECUTIVE CONSULTATION`;
  const defaultDesc =
    'Connect directly with our specialized engineers for customized equipment quotes, lubrication surveys, genuine parts dispatch, or turnkey crushing advice.';

  return (
    <section className="w-full relative overflow-hidden bg-gradient-to-br from-amber-50/70 via-white to-slate-50 border-y border-amber-200/50 py-10 sm:py-14 my-8 sm:my-12 select-none shadow-sm">
      {/* Soft Ambient Radiance */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left Side - Typography & State Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-8 text-center lg:text-left"
          >
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#F1B030]/50 text-[#0B2545] text-[10px] sm:text-[11px] font-mono font-bold tracking-wider shadow-sm uppercase">
                <Sparkles className="w-3 h-3 text-[#F1B030]" />
                <span>{badge || defaultBadge}</span>
              </div>

              <div className="hidden sm:inline-flex items-center gap-1.5 text-slate-500 text-xs font-mono font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Statewide 33-District Gujarat Dispatch</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-tight mb-2 text-[#0B2545] leading-tight">
              {headline || (
                <>
                  Ready to Power Operations with <br className="hidden sm:inline" />
                  <span className="text-[#F1B030]">{currentCompany.name}?</span>
                </>
              )}
            </h2>

            <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {description || defaultDesc}
            </p>

            {/* Gujarat Network Badges */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center lg:justify-start gap-1.5 text-[10px] font-mono text-slate-500">
              <span className="text-amber-800 font-bold">STATEWIDE DEPOTS:</span>
              {['Ahmedabad HQ', 'Vadodara', 'Surat', 'Rajkot', 'Gandhidham', 'Mehsana'].map((city, cIdx) => (
                <span key={cIdx} className="bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200 text-slate-700">
                  {city}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center lg:items-end justify-center gap-2.5"
          >
            <Link 
              href={actionLink} 
              className="w-full sm:w-auto bg-[#F1B030] hover:bg-[#ffc658] text-[#0B2545] px-6 py-3 rounded-full font-heading font-bold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group cursor-pointer hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <span>{actionText}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a 
              href={`tel:${currentCompany.contactPhone.replace(/\s+/g, '')}`}
              className="w-full sm:w-auto bg-white hover:bg-slate-50 border border-slate-300 text-[#0B2545] px-5 py-2.5 rounded-full font-heading font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 text-center cursor-pointer hover:-translate-y-0.5 whitespace-nowrap shadow-sm"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#F1B030]" />
              <span>Helpline: {currentCompany.contactPhone}</span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
