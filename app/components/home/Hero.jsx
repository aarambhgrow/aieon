'use client';

import Link from 'next/link';
import { ArrowRight, Wrench, Zap, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen lg:h-screen w-full flex flex-col justify-between overflow-hidden border-b border-slate-200 pt-24 pb-6">
      
      {/* BACKGROUND AREA - Full background image without split/clip-path */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(/images/h-bg.png)` 
          }}
        >
        </div>
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full my-auto py-8 lg:py-0">
        <div className="max-w-xl">
          
          {/* Minimal Pill Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F1B030] text-[10px] font-bold tracking-widest uppercase mb-3 shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030] animate-pulse"></span>
            POWERING INDUSTRY & PROGRESS
          </motion.div>

          {/* Compact Refined Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug mb-3"
          >
            Reliable Equipment. <span className="text-[#F1B030]">Trusted Service.</span> Powerful Performance.
          </motion.h1>

          {/* Short Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-5 max-w-lg font-medium"
          >
            Dependable construction equipment, industrial solutions, lubricants, tyres, and electric mobility products backed by professional support.
          </motion.p>

          {/* Action Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <Link 
              href="/products" 
              className="bg-[#F1B030] hover:bg-[#DFA01F] text-[#1a4a75] px-5 py-2.5 rounded-md font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-1.5 group"
            >
              Explore Solutions 
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/contact" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white px-5 py-2.5 rounded-md font-semibold text-xs transition-all text-center"
            >
              Contact Us
            </Link>
          </motion.div>

        </div>
      </div>

      {/* 3 FEATURE CARDS - Responsive horizontal/stacked row at the bottom */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full mt-4 lg:mt-0"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          <div className="bg-[#1a4a75]/90 lg:bg-[#1a4a75]/80 backdrop-blur-md border border-white/15 px-3.5 py-2.5 rounded-md flex items-center gap-3 shadow-xl">
            <div className="p-2 rounded-md bg-[#F1B030] text-[#1a4a75] shrink-0">
              <Wrench className="w-3.5 h-3.5" />
            </div>
            <div>
              <h4 className="text-white text-xs font-bold">Construction & Industrial</h4>
              <p className="text-slate-300 text-[10px]">Heavy-duty trusted solutions</p>
            </div>
          </div>

          <div className="bg-[#1a4a75]/90 lg:bg-[#1a4a75]/80 backdrop-blur-md border border-white/15 px-3.5 py-2.5 rounded-md flex items-center gap-3 shadow-xl">
            <div className="p-2 rounded-md bg-[#F1B030] text-[#1a4a75] shrink-0">
              <Zap className="w-3.5 h-3.5" />
            </div>
            <div>
              <h4 className="text-white text-xs font-bold">Electric Mobility</h4>
              <p className="text-slate-300 text-[10px]">Sustainable eco-friendly tech</p>
            </div>
          </div>

          <div className="bg-[#1a4a75]/90 lg:bg-[#1a4a75]/80 backdrop-blur-md border border-white/15 px-3.5 py-2.5 rounded-md flex items-center gap-3 shadow-xl">
            <div className="p-2 rounded-md bg-[#F1B030] text-[#1a4a75] shrink-0">
              <Award className="w-3.5 h-3.5" />
            </div>
            <div>
              <h4 className="text-white text-xs font-bold">Lubricants & Tyres</h4>
              <p className="text-slate-300 text-[10px]">Peak performance maintenance</p>
            </div>
          </div>

        </div>
      </motion.div>

    </section>
  );
}