'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DIRECTORS = [
  { name: 'Kamal Patel', role: 'Managing Director', bio: 'Steering decades of corporate growth, strategic foresight, and global operational standards.' },
  { name: 'Apruv Patel', role: 'Executive Director', bio: 'Driving international market expansion and modern industrial engineering transformation.' },
  { name: 'Jayesh Patel', role: 'Director of Operations', bio: 'Overseeing complex plant workflows and rigorous quality assurance frameworks.' },
  { name: 'Grathit Patel', role: 'Technical Director', bio: 'Pioneering advanced architectural innovations and next-generation technical infrastructure.' },
  { name: 'Rohit Patel', role: 'Director of Strategy', bio: 'Shaping long-term enterprise milestones and sustainable financial modeling.' },
];

const MANAGEMENT = [
  { name: 'Yug Trivedi', role: 'Finance Head', bio: 'Managing corporate capital investments and fiscal compliance with absolute precision.' },
  { name: 'Kunal Raval', role: 'HR Head', bio: 'Cultivating top-tier engineering talent and fostering a high-performance workplace culture.' },
];

export default function Leadership() {
  const [selectedLeader, setSelectedLeader] = useState(DIRECTORS[0]);

  return (
    <section id="leadership" className="bg-white py-24 sm:py-14 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
            <span className="text-[#1A4A75] text-[11px] font-bold tracking-[0.25em] uppercase">
              Corporate Governance
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-manrope)] font-[800] text-[28px] sm:text-[36px] text-[#1A4A75] leading-[1.15] tracking-[-0.025em] mb-4"
          >
            Driving Purpose Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">Excellence</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-[family-name:var(--font-inter)] text-slate-600 text-[14px] sm:text-[15px] leading-relaxed"
          >
            A unified executive board steering our enterprise with clarity, long-term vision, and uncompromising core values.
          </motion.p>
        </div>

        {/* Non-Card Split Editorial Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Interactive Names List */}
          <div className="lg:col-span-7 flex flex-col">

            {/* Directors Group */}
            <div className="mb-10">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[#1A4A75] text-[11px] font-bold tracking-[0.25em] uppercase">
                  Board of Directors
                </span>
                <span className="flex-1 h-px bg-slate-200" />
              </div>

              <div className="space-y-2">
                {DIRECTORS.map((person) => {
                  const isActive = selectedLeader.name === person.name;
                  return (
                    <button
                      key={person.name}
                      onClick={() => setSelectedLeader(person)}
                      onMouseEnter={() => setSelectedLeader(person)}
                      className={`w-full text-left py-4 px-6 rounded-md transition-all duration-300 flex items-center justify-between group ${
                        isActive
                          ? 'bg-[#0F2D4A] text-white shadow-md'
                          : 'hover:bg-slate-50 text-[#0F2D4A]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`text-xs font-mono font-bold ${isActive ? 'text-[#F1B030]' : 'text-slate-400'}`}>
                          /
                        </span>
                        <span className="font-[family-name:var(--font-manrope)] text-lg font-bold tracking-tight">
                          {person.name}
                        </span>
                      </div>

                      <span className={`text-xs tracking-wider uppercase font-medium transition-colors ${
                        isActive ? 'text-[#F1B030]' : 'text-slate-400 group-hover:text-[#1A4A75]'
                      }`}>
                        {person.role}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Management Group */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[#1A4A75] text-[11px] font-bold tracking-[0.25em] uppercase">
                  Executive Management
                </span>
                <span className="flex-1 h-px bg-slate-200" />
              </div>

              <div className="space-y-2">
                {MANAGEMENT.map((person) => {
                  const isActive = selectedLeader.name === person.name;
                  return (
                    <button
                      key={person.name}
                      onClick={() => setSelectedLeader(person)}
                      onMouseEnter={() => setSelectedLeader(person)}
                      className={`w-full text-left py-4 px-6 rounded-md transition-all duration-300 flex items-center justify-between group ${
                        isActive
                          ? 'bg-[#0F2D4A] text-white shadow-md'
                          : 'hover:bg-slate-50 text-[#0F2D4A]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`text-xs font-mono font-bold ${isActive ? 'text-[#F1B030]' : 'text-slate-400'}`}>
                          /
                        </span>
                        <span className="font-[family-name:var(--font-manrope)] text-lg font-bold tracking-tight">
                          {person.name}
                        </span>
                      </div>

                      <span className={`text-xs tracking-wider uppercase font-medium transition-colors ${
                        isActive ? 'text-[#F1B030]' : 'text-slate-400 group-hover:text-[#1A4A75]'
                      }`}>
                        {person.role}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Executive Spotlight Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-8 sm:p-10 relative overflow-hidden min-h-[320px] flex flex-col justify-between">

              <div className="absolute top-0 right-0 w-48 h-48 bg-[#F1B030]/10 rounded-full blur-3xl pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedLeader.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  <div className="inline-block px-3 py-1 rounded-full bg-[#1A4A75]/10 text-[#1A4A75] text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
                    {selectedLeader.role}
                  </div>

                  <h3 className="font-[family-name:var(--font-manrope)] text-3xl font-[800] text-[#0F2D4A] tracking-tight mb-4">
                    {selectedLeader.name}
                  </h3>

                  <p className="font-[family-name:var(--font-inter)] text-slate-600 text-base leading-relaxed">
                    {selectedLeader.bio}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-12 pt-6 border-t border-slate-200 flex items-center justify-between">
                <span className="font-[family-name:var(--font-inter)] text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Leadership Index
                </span>
                <span className="w-8 h-8 rounded-full bg-[#1A4A75] text-[#F1B030] font-mono text-xs flex items-center justify-center font-bold">
                  {selectedLeader.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}