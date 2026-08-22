'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function KomatsuEquipment() {
  const services = ['Sales', 'Service', 'Spare Parts'];

  return (
    <section className="py-16 lg:py-16 bg-slate-50 border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Content (Flipped layout for visual rhythm) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
              <span className="text-[#1A4A75] text-[10px] font-bold tracking-widest uppercase">
                Komatsu Equipment
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1A4A75] tracking-tight mb-3">
              Komatsu <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">Equipment</span>
            </h2>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 font-medium">
              Built for extreme durability and advanced productivity, our Komatsu lineup features cutting-edge technology and robust earthmoving capabilities designed to excel in the toughest terrain.
            </p>

            <div className="mb-6">
              <span className="text-[11px] font-bold text-[#0F2D4A] uppercase tracking-wider block mb-2.5">
                Core Offerings:
              </span>
              <div className="flex flex-wrap gap-2">
                {services.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-200 text-[#0F2D4A] text-xs font-semibold shadow-sm">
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
              Request Specifications
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#F1B030]" />
            </Link>
          </motion.div>

          {/* Right Visual Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative order-1 lg:order-2"
          >
            <div className="relative rounded-md overflow-hidden shadow-xl border border-slate-200 aspect-[16/10] bg-slate-900">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{ backgroundImage: `url('/images/s2.jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#1A4A75]/90 text-[#F1B030] text-[10px] font-bold tracking-widest uppercase backdrop-blur-md border border-white/10">
                  Global Standard
                </span>
                <span className="text-white text-xs font-mono font-bold">// 02</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}