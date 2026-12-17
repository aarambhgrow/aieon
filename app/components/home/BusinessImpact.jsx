'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { TrendingUp, Award } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

function Counter({ value }) {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    const formatted = Math.floor(latest).toLocaleString();
    return `${formatted}${suffix}`;
  });

  useEffect(() => {
    const controls = animate(count, numericValue, {
      duration: 1.8,
      ease: "easeOut",
    });
    return controls.stop;
  }, [count, numericValue]);
  return <motion.span>{rounded}</motion.span>;
}

export default function BusinessImpact() {
  const { currentCompany } = useCompany();
  const stats = currentCompany.stats || [
    { value: "6+", label: "Years of Experience" },
    { value: "100+", label: "Employees" },
    { value: "1,500+", label: "Customers" },
    { value: "6", label: "Locations" },
  ];

  return (
    <section className="py-14 sm:py-20 bg-white relative border-b border-slate-200/80 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000004_1px,transparent_1px),linear-gradient(to_bottom,#00000004_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          key={`${currentCompany.id}-impact-header`}
          initial={{ opacity: 0, y: -45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 pb-6 border-b border-slate-200"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-2.5 font-bold">
              <TrendingUp className="w-3.5 h-3.5 text-[#D97706]" />
              <span>{currentCompany.shortName} {"// VERIFIED OPERATIONAL BENCHMARKS"}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-[#07131D] leading-tight">
              Operational Scale <span className="text-[#D97706]">Across Gujarat</span>
            </h2>
          </div>

          <div className="lg:col-span-5 border-l-2 border-[#D97706] pl-4">
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              6 regional depots, certified technicians, and full OEM equipment support for <strong className="text-[#0B2545]">{currentCompany.name}</strong>.
            </p>
          </div>
        </motion.div>

        {/* ANIMATION FROM BOTTOM: 4-Column Architectural Metric Towers rise from Bottom with Stagger */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <motion.div 
              key={`${currentCompany.id}-${idx}-${stat.label}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="flex flex-col justify-between relative group p-5 sm:p-7 rounded-sm bg-gradient-to-b from-slate-50 to-white border border-slate-200/90 hover:border-[#D97706] hover:shadow-xl transition-all duration-300 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  METRIC // 0{idx + 1}
                </span>
                <Award className="w-4 h-4 text-slate-300 group-hover:text-[#D97706] transition-colors" />
              </div>
              <div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#0B2545] tracking-tight mb-1.5">
                  <Counter value={stat.value} />
                </div>
                <span className="text-slate-600 text-xs sm:text-sm font-bold block leading-snug">
                  {stat.label}
                </span>
              </div>

              {/* High-Tech Gauge Bar Accent */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-[#D97706] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}