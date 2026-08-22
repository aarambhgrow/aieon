'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Building2, Wrench, Award, Users, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function WhatWeDeliver() {
  const categories = [
    { 
      title: "L&T Construction Equipment", 
      offerings: ["Sales", "Service", "Spare Parts"],
      tag: "01 / Machinery",
      icon: ShieldCheck,
      href: "/services"
    },
    { 
      title: "Komatsu Equipment", 
      offerings: ["Sales", "Service", "Spare Parts"],
      tag: "02 / Heavy Earthmovers",
      icon: Building2,
      href: "/services"
    },
    { 
      title: "Propel Industries", 
      offerings: ["Sales", "Service", "Spare Parts"],
      tag: "03 / Engineering",
      icon: Wrench,
      href: "/services"
    },
    { 
      title: "ExxonMobil Lubricants Pvt. Ltd.", 
      offerings: ["Sales", "Service"],
      tag: "04 / Lubricants",
      icon: ShieldCheck,
      href: "/services"
    },
    { 
      title: "ASCENSO Tyres", 
      offerings: ["Sales", "Service"],
      tag: "05 / Mobility",
      icon: Award,
      href: "/services"
    },
    { 
      title: "PROPEL EV", 
      offerings: ["Sales"],
      tag: "06 / Green Tech",
      icon: Users,
      href: "/services"
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#07131D] text-slate-100 relative overflow-hidden">
      
      {/* Industrial Background Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-10 pointer-events-none mix-blend-luminosity"
        style={{ backgroundImage: "url('/images/business-industrial.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07131D]/95 via-[#07131D]/90 to-[#040A10] pointer-events-none" />

      {/* Glow Accents */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-[#1A4A75]/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-32 w-80 h-80 bg-[#F1B030]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-slate-800"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#F1B030] text-[11px] font-mono tracking-widest uppercase mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Core Services &amp; Expertise</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug">
              Industrial Solutions Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F1B030] to-[#dfa01f]">Maximum Uptime</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-sm leading-relaxed">
            Comprehensive authorized portfolios engineered to scale your operational workflow with absolute reliability.
          </p>
        </motion.div>

        {/* Modern Interactive Bento Grid Structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="relative bg-gradient-to-br from-white/[0.06] to-white/[0.01] border border-white/10 p-6 rounded-2xl hover:border-[#F1B030]/50 transition-all duration-300 group shadow-xl backdrop-blur-md flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle top hover illumination line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F1B030]/0 group-hover:via-[#F1B030] to-transparent transition-all duration-500" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[#F1B030] group-hover:bg-[#F1B030] group-hover:text-[#07131D] transition-all duration-300 shadow-inner">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-4 group-hover:text-[#F1B030] transition-colors">
                    {item.title}
                  </h3>

                  {/* Offerings list tags */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {item.offerings.map((offering, oIdx) => (
                      <span key={oIdx} className="inline-flex items-center gap-1.5 text-xs text-slate-300 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-lg">
                        <CheckCircle2 className="w-3 h-3 text-[#F1B030]" />
                        {offering}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Clickable Card Link Wrapper matching UX flow */}
                <Link 
                  href={item.href}
                  className="absolute inset-0 z-10 focus:outline-none focus:ring-2 focus:ring-[#F1B030]/50 rounded-2xl"
                  aria-label={`Explore ${item.title}`}
                />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}