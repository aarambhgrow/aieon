'use client';

import { motion } from 'framer-motion';

export default function ServicesHero() {
  return (
    <section className="relative min-h-[80vh] lg:h-[85vh] w-full flex flex-col justify-between overflow-hidden border-b border-slate-200 pt-24 pb-6">
      
      {/* BACKGROUND AREA - Full background image with a professional overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url('/images/s-bg.png')` 
          }}
        >
          {/* Overlay to ensure high text clarity */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/60 to-transparent" />
        </div>
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full my-auto py-8 lg:py-0">
        <div className="max-w-2xl">
          
          {/* Eyebrow Pill Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F1B030] text-[10px] font-bold tracking-widest uppercase mb-3 shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030] animate-pulse"></span>
            OUR SERVICES
          </motion.div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug mb-3 drop-shadow-md"
          >
            Engineering Enterprise Excellence Through Advanced <span className="text-[#F1B030]">Capabilities.</span>
          </motion.h1>

          {/* Content Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xs sm:text-sm text-slate-100 leading-relaxed max-w-lg font-medium drop-shadow"
          >
            Discover our comprehensive portfolio of high-performance industrial equipment, precision engineering solutions, sustainable automotive components, and next-generation mobility infrastructure designed to accelerate global operational standards.
          </motion.p>

        </div>
      </div>

      {/* Empty spacer div for layout alignment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full mt-4 lg:mt-0" />

    </section>
  );
}