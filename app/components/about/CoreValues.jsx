'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Target, Users, Lightbulb, HeartHandshake } from 'lucide-react';

const VALUES = [
  {
    number: '01',
    title: 'Integrity',
    tagline: 'Absolute Ethics & Transparency',
    desc: 'Doing business with absolute honesty, clarity, and uncompromising ethics in every relationship we build.',
    icon: ShieldCheck,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '02',
    title: 'Excellence',
    tagline: 'Unmatched Quality Standards',
    desc: 'Maintaining exceptionally high benchmarks across our technical solutions, products, and daily workflows.',
    icon: Award,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '03',
    title: 'Responsibility',
    tagline: 'Accountable Ownership',
    desc: 'Taking total ownership of our industrial commitments to clients, partners, and the community.',
    icon: Target,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '04',
    title: 'Customer Focus',
    tagline: 'Client-Centric Engineering',
    desc: 'Deeply understanding unique requirements to engineer meaningful, long-lasting strategic solutions.',
    icon: HeartHandshake,
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '05',
    title: 'Collaboration',
    tagline: 'Synergy & Teamwork',
    desc: 'Growing successfully through unified teamwork, shared professional expertise, and mutual trust.',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '06',
    title: 'Innovation',
    tagline: 'Progressive Future Vision',
    desc: 'Continuously exploring modern, forward-thinking approaches to maximize long-term value creation.',
    icon: Lightbulb,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function CoreValues() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="bg-[#FFFFFF] py-[48px] lg:py-[56px] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-[680px] mb-[40px]">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-[12px] py-[4px] rounded-full bg-[#1A4A75]/15 text-[#1A4A75] text-[10px] sm:text-[11px] font-[600] tracking-[0.16em] uppercase mb-[10px]"
          >
            <span className="w-[5px] h-[5px] rounded-full bg-[#F1B030]" />
            Corporate Philosophy
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-manrope)] text-[22px] sm:text-[26px] lg:text-[30px] font-[800] text-[#1A4A75] tracking-[-0.025em] leading-[1.15] mb-[10px]"
          >
            Built on Purpose.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">
              Driven by Values
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-[family-name:var(--font-inter)] text-[12px] sm:text-[13px] lg:text-[14px] font-[400] text-[#64748B] leading-[1.6] max-w-[650px]"
          >
            An elite interactive showcase designed with a fluid panel aesthetic on desktop and an optimized clean experience on mobile devices.
          </motion.p>
        </div>

        {/* Mobile View (< lg) */}
        <div className="flex lg:hidden flex-col gap-4">
          {VALUES.map((val) => {
            const IconComp = val.icon;
            return (
              <motion.div 
                key={val.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group relative rounded-[8px] p-5 shadow-sm overflow-hidden text-white min-h-[220px] flex flex-col justify-between"
              >
                {/* Background Image with Hover Effect */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${val.image})` }}
                />

                {/* Navy Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/95 via-[#0F2D4A]/75 to-[#1A4A75]/50" />

                <div className="relative z-10 flex items-center justify-between mb-4">
                  <div className="w-[36px] h-[36px] rounded-[6px] bg-white/10 backdrop-blur-[10px] border border-white/15 text-[#F1B030] flex items-center justify-center">
                    <IconComp className="w-[18px] h-[18px]" />
                  </div>
                  <span className="font-[family-name:var(--font-manrope)] text-[16px] font-[800] text-[#F1B030]">
                    {val.number}
                  </span>
                </div>

                <div className="relative z-10">
                  <div className="font-[family-name:var(--font-inter)] text-[10px] font-[600] text-[#F1B030] tracking-[0.2em] uppercase mb-1">
                    {val.tagline}
                  </div>
                  <h3 className="font-[family-name:var(--font-manrope)] text-[18px] font-[800] text-white tracking-tight mb-2">
                    {val.title}
                  </h3>
                  <p className="font-[family-name:var(--font-inter)] text-[13px] font-[400] text-white/90 leading-[1.6]">
                    {val.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Desktop View (lg+) */}
        <div className="hidden lg:flex items-stretch gap-3 min-h-[340px]">
          {VALUES.map((val, idx) => {
            const IconComp = val.icon;
            const isActive = activeIdx === idx;

            return (
              <motion.div
                key={val.number}
                onMouseEnter={() => setActiveIdx(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`relative rounded-[8px] overflow-hidden transition-all duration-500 cursor-pointer flex flex-col justify-between p-6 ${
                  isActive 
                    ? 'flex-[2.4] shadow-2xl text-white' 
                    : 'flex-[0.75] bg-[#F8FAFC] border border-slate-200/80 text-[#0F2D4A]'
                }`}
              >
                {/* Background Image for Active Card */}
                {isActive && (
                  <>
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 scale-105"
                      style={{ backgroundImage: `url(${val.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/95 via-[#0F2D4A]/70 to-[#1A4A75]/50" />
                    <div className="absolute top-0 right-0 w-48 h-48 bg-[#F1B030]/15 rounded-full blur-3xl pointer-events-none" />
                  </>
                )}

                {/* Top Meta Area */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className={`w-[36px] h-[36px] rounded-[6px] flex items-center justify-center transition-colors duration-300 ${
                    isActive 
                      ? 'bg-white/10 backdrop-blur-[10px] border border-white/15 text-[#F1B030]' 
                      : 'bg-white border border-slate-200 text-[#1A4A75]'
                  }`}>
                    <IconComp className="w-[18px] h-[18px]" />
                  </div>
                  <span className={`font-[family-name:var(--font-manrope)] text-[18px] font-[800] tracking-tight ${
                    isActive ? 'text-[#F1B030]' : 'text-slate-400'
                  }`}>
                    {val.number}
                  </span>
                </div>

                {/* Bottom Content Area */}
                <div className="relative z-10 mt-8">
                  <div className={`font-[family-name:var(--font-inter)] text-[10px] font-[600] tracking-[0.2em] uppercase mb-1.5 transition-colors duration-300 ${
                    isActive ? 'text-[#F1B030]' : 'text-slate-400'
                  }`}>
                    {val.tagline}
                  </div>

                  <h3 className={`font-[family-name:var(--font-manrope)] font-[800] tracking-tight transition-all duration-300 ${
                    isActive ? 'text-[22px] text-white mb-2' : 'text-[15px] text-[#0F2D4A] mb-0 truncate'
                  }`}>
                    {val.title}
                  </h3>

                  {/* Description reveals smoothly only on the active expanded panel */}
                  <div className={`grid transition-all duration-500 ease-in-out ${
                    isActive ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}>
                    <div className="overflow-hidden">
                      <p className="font-[family-name:var(--font-inter)] text-[13px] font-[400] text-white/90 leading-[1.65]">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}