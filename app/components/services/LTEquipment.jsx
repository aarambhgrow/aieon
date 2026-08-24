'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LTEquipment() {
  const services = ['Sales', 'Service', 'Spare Parts'];

  return (
    <section className="py-16 lg:py-16 bg-white border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Visual Card with Accent */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-md overflow-hidden shadow-xl border border-slate-200 aspect-[16/10] bg-slate-900">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{ backgroundImage: `url('/images/ss1.jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#1A4A75]/90 text-[#F1B030] text-[10px] font-bold tracking-widest uppercase backdrop-blur-md border border-white/10">
                  Heavy Engineering
                </span>
                <span className="text-white text-xs font-mono font-bold">// 01</span>
              </div>
            </div>
            
            {/* Decorative background blur element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#F1B030]/10 rounded-full blur-2xl -z-10 pointer-events-none" />
          </motion.div>

          {/* Right Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
              <span className="text-[#1A4A75] text-[10px] font-bold tracking-widest uppercase">
                L&T Construction Equipment
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1A4A75] tracking-tight mb-3">
              L&T Construction <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">Equipment</span>
            </h2>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 font-medium">
              Engineered for maximum uptime and structural reliability, our heavy equipment portfolio delivers precision hydraulic power and unmatched operational efficiency for mission-critical infrastructure projects.
            </p>

            {/* Service Tags */}
            <div className="mb-6">
              <span className="text-[11px] font-bold text-[#0F2D4A] uppercase tracking-wider block mb-2.5">
                Core Offerings:
              </span>
              <div className="flex flex-wrap gap-2">
                {services.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-50 border border-slate-200 text-[#0F2D4A] text-xs font-semibold shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F1B030]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 bg-[#0F2D4A] hover:bg-[#1A4A75] text-white px-5 py-2.5 rounded-md font-bold text-xs transition-all shadow-md group"
            >
              Inquire About Equipment
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#F1B030]" />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}