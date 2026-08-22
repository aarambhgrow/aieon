'use client';

import { motion } from 'framer-motion';
import { Target, Compass } from 'lucide-react';

const CARDS = [
  {
    number: '01',
    label: 'OUR MISSION',
    title: 'Our Mission',
    desc: 'Our core mission and long-term vision anchor every initiative, ensuring sustained partnership and industrial leadership.',
    icon: Target,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '02',
    label: 'OUR VISION',
    title: 'Our Vision',
    desc: 'Driving sustainable growth through advanced industrial solutions and uncompromising operational standards worldwide.',
    icon: Compass,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function CoreValues() {
  return (
    <section className="bg-[#FFFFFF] py-10 sm:py-12 lg:py-10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-[680px] mb-8 sm:mb-10 lg:mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A4A75]/10 text-[#1A4A75] text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] uppercase mb-2.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
            Purpose & Direction
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-manrope)] text-[22px] sm:text-[28px] lg:text-[34px] font-[800] text-[#1A4A75] tracking-[-0.025em] leading-[1.15] mb-2.5"
          >
            Driving Purpose Through{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">
              Excellence
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-[family-name:var(--font-inter)] text-[13px] sm:text-[14px] font-[400] text-[#64748B] leading-[1.6] max-w-[650px]"
          >
            Our core mission and long-term vision anchor every initiative, ensuring sustained partnership and industrial leadership.
          </motion.p>
        </div>

        {/* Mission & Vision Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {CARDS.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group relative rounded-xl overflow-hidden h-[240px] sm:h-[260px] lg:h-[280px] p-5 sm:p-6 lg:p-7 flex flex-col justify-between shadow-sm"
              >
                {/* Background Image with Hover Scale */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[650ms] group-hover:scale-[1.05]"
                  style={{ backgroundImage: `url(${card.image})` }}
                />

                {/* Navy Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/95 via-[#0F2D4A]/70 to-[#1A4A75]/50" />

                {/* Top Row: Icon Box & Number */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-lg bg-white/10 backdrop-blur-[10px] border border-white/15 flex items-center justify-center text-[#F1B030]">
                    <IconComp className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className="font-[family-name:var(--font-manrope)] text-[18px] sm:text-[22px] font-[800] text-[#F1B030] tracking-[-0.02em]">
                    {card.number}
                  </span>
                </div>

                {/* Bottom Row: Label, Title & Description Content */}
                <div className="relative z-10">
                  <div className="font-[family-name:var(--font-inter)] text-[10px] sm:text-[11px] font-[600] text-[#F1B030] tracking-[0.2em] uppercase mb-1.5">
                    {card.label}
                  </div>
                  
                  <h3 className="font-[family-name:var(--font-manrope)] text-[18px] sm:text-[20px] font-[800] text-white tracking-tight mb-1.5">
                    {card.title}
                  </h3>

                  <p className="font-[family-name:var(--font-inter)] text-[12px] sm:text-[13px] lg:text-[14px] font-[400] text-white/90 leading-[1.55] max-w-[540px]">
                    {card.desc}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}