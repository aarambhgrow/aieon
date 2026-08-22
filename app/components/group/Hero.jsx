'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] lg:h-[85vh] w-full flex flex-col justify-between overflow-hidden border-b border-slate-200 pt-28 pb-16 bg-slate-950">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-70"
          style={{ backgroundImage: `url('/images/g-bg.png')` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full my-auto py-12">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[#F1B030] text-[10px] font-bold tracking-widest uppercase mb-4 shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030] animate-pulse"></span>
            OUR PRESENCE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-extrabold text-white tracking-tight leading-[1.15] mb-5 drop-shadow-md"
          >
            A Growing Network Across <span className="text-[#F1B030]">Gujarat.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl font-medium drop-shadow mb-4"
          >
            Our strategic locations help us stay connected with customers and provide accessible business and service support across the region.
          </motion.p>

          {/* Contact / Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#F1B030] hover:bg-[#dfa01f] text-slate-950 px-6 py-3 rounded-md font-bold text-xs transition-all shadow-lg group"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}