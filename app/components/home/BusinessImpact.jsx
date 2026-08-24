'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

// Helper component for count-up animation
function Counter({ value }) {
  const numericValue = parseInt(value.replace(/,/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    const formatted = Math.floor(latest).toLocaleString();
    return `${formatted}${suffix}`;
  });

  useEffect(() => {
    const controls = animate(count, numericValue, {
      duration: 2,
      ease: "easeOut",
    });
    return controls.stop;
  }, [count, numericValue]);

  return <motion.span>{rounded}</motion.span>;
}

export default function BusinessImpact() {
  const stats = [
    { value: "6+", label: "Years of Experience" },
    { value: "100+", label: "Employees" },
    { value: "1,500+", label: "Customers" },
    { value: "6", label: "Locations" }
  ];

  return (
    <section className="py-8 sm:py-10 bg-white relative">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[150px] sm:h-[200px] bg-[#1a4a75]/5 blur-[90px] sm:blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end mb-6 pb-6 border-b border-slate-200/80"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[#1a4a75] text-[11px] font-semibold tracking-wide mb-2">
              <TrendingUp className="w-3 h-3 text-[#F1B030]" />
              <span>Proven Growth & Trust</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a4a75] tracking-tight leading-snug">
              Experience That Moves <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">Businesses Forward</span>
            </h2>
          </div>

          <div className="lg:col-span-5 border-l-2 border-[#F1B030] pl-4">
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-relaxed">
              Our growing presence, experienced team and strong customer relationships reflect our commitment to delivering dependable products and long-term support.
            </p>
          </div>
        </motion.div>

        {/* Minimalist 4-Column Inline Stream */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              className="flex flex-col items-center text-center relative group p-2.5 sm:p-3 rounded-md hover:bg-slate-50/60 transition-colors duration-300"
            >
              <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1a4a75] tracking-tight mb-0.5">
                <Counter value={stat.value} />
              </span>
              <span className="text-slate-500 text-xs sm:text-sm font-semibold mb-2 sm:mb-2.5">
                {stat.label}
              </span>

              {/* Animated minimalist underline accent */}
              <div className="w-8 sm:w-10 h-1 bg-slate-200 rounded-full overflow-hidden">
                <div className="w-full h-full bg-[#F1B030] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}