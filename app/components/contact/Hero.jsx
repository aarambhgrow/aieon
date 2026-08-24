'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-[75vh] lg:h-[85vh] w-full flex flex-col justify-between overflow-hidden border-b border-slate-200 pt-24 pb-12 bg-slate-950">

      {/* Background Image */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-50"
          style={{
            backgroundImage: "url('/images/c-bg.png')",
          }}
        />

        {/* Gradient Overlay */}
        {/* <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-slate-950/30" /> */}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full my-auto py-12">

        <div className="max-w-3xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[#F1B030] text-[10px] font-bold tracking-widest uppercase mb-4 shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030] animate-pulse" />
            CONTACT US
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 drop-shadow-md"
          >
            Let&apos;s Start a{' '}
            <span className="text-[#F1B030]">
              Conversation.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl font-medium drop-shadow mb-6"
          >
            Have a product or service requirement? Get in touch with our team
            to discuss your construction equipment, industrial solutions,
            lubricants, tyres, or electric mobility requirements.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >

            <Link
              href="/services"
              className="px-5 py-2.5 rounded-lg bg-[#F1B030] text-slate-950 text-xs font-bold transition-all hover:bg-[#d89c26] shadow-md"
            >
              Explore Services
            </Link>

            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold transition-all hover:bg-white/20"
            >
              Quick Enquiry
            </Link>

          </motion.div>

        </div>
      </div>
    </section>
  );
}