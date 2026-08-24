'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutHero() {
  const scrollToLeadership = (e) => {
    e.preventDefault();

    const element = document.getElementById('leadership');

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section className="relative min-h-[80vh] lg:h-[85vh] w-full flex flex-col justify-between overflow-hidden border-b border-slate-200 pt-24 pb-6">

      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/images/a-bg.png)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/50 to-transparent" />
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full my-auto py-8 lg:py-0">
        <div className="max-w-xl">

          {/* LABEL */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F1B030] text-[10px] font-bold tracking-widest uppercase mb-3 shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030] animate-pulse" />
            ABOUT AEON
          </motion.div>

          {/* HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug mb-3 drop-shadow-md"
          >
            Built on Trust.{' '}
            <span className="text-[#F1B030]">
              Driven by Ambition.
            </span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xs sm:text-sm text-slate-100 leading-relaxed mb-5 max-w-lg font-medium drop-shadow"
          >
            AEON Infra Solutions delivers dependable construction equipment,
            industrial solutions, lubricants, tyres, and electric mobility
            products supported by professional sales and service.
          </motion.p>

          {/* ACTIONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >

            {/* TEAM BUTTON */}
            <button
              type="button"
              onClick={scrollToLeadership}
              className="bg-[#F1B030] hover:bg-[#DFA01F] text-[#1a4a75] px-5 py-2.5 rounded-md font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-1.5 group cursor-pointer"
            >
              <span>Meet Our Team</span>

              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* CONTACT BUTTON */}
            <Link
              href="/contact"
              className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white px-5 py-2.5 rounded-md font-semibold text-xs transition-all text-center shadow-md flex items-center justify-center"
            >
              Get in Touch
            </Link>

          </motion.div>
        </div>
      </div>

      {/* BOTTOM SPACING */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full mt-4 lg:mt-0" />

    </section>
  );
}