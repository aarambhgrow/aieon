'use client';

import { motion } from 'framer-motion';
import { Network, ArrowDown, Cpu, ShieldCheck, Layers } from 'lucide-react';

export default function GroupEcosystem() {
  return (
    <section className="py-24 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Gradient Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-3">
            <Network className="w-3.5 h-3.5 text-[#1A4A75]" />
            <span className="text-[#1A4A75] text-[10px] font-bold tracking-widest uppercase">
              Ecosystem Architecture
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A4A75] tracking-tight">
            Group <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">Ecosystem</span>
          </h2>
        </motion.div>

        {/* Visual Flowchart / Diagram UI */}
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Root Node */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full sm:w-80 bg-[#1A4A75] text-white border-2 border-[#F1B030] rounded-md p-6 text-center shadow-xl relative z-10"
          >
            <span className="text-[10px] font-bold text-[#F1B030] tracking-widest uppercase block mb-1">// PARENT ORGANIZATION</span>
            <h3 className="text-2xl font-extrabold tracking-tight">AIMS GROUP</h3>
          </motion.div>

          {/* Connector Arrow */}
          <div className="my-4 text-[#F1B030] flex flex-col items-center">
            <span className="w-0.5 h-8 bg-slate-300 block mb-1" />
            <ArrowDown className="w-5 h-5 animate-bounce text-[#1A4A75]" />
            <span className="w-0.5 h-8 bg-slate-300 block mt-1" />
          </div>

          {/* Child Nodes Grid - Mobile Responsive */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-slate-50 border border-slate-200 rounded-md p-6 text-center shadow-md hover:border-[#F1B030] hover:shadow-lg transition-all"
            >
              <div className="w-10 h-10 rounded-md bg-[#1A4A75] text-[#F1B030] flex items-center justify-center mx-auto mb-3 shadow-sm">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-[#1A4A75] tracking-widest uppercase block mb-1">Sales & Services</span>
              <h4 className="font-extrabold text-[#1A4A75] text-sm sm:text-base">AIMS Sales & Services</h4>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-slate-50 border border-slate-200 rounded-md p-6 text-center shadow-md hover:border-[#F1B030] hover:shadow-lg transition-all"
            >
              <div className="w-10 h-10 rounded-md bg-[#1A4A75] text-[#F1B030] flex items-center justify-center mx-auto mb-3 shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-[#1A4A75] tracking-widest uppercase block mb-1">Business Operations</span>
              <h4 className="font-extrabold text-[#1A4A75] text-sm sm:text-base">AIMS Corporation</h4>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-slate-50 border border-slate-200 rounded-md p-6 text-center shadow-md hover:border-[#F1B030] hover:shadow-lg transition-all"
            >
              <div className="w-10 h-10 rounded-md bg-[#1A4A75] text-[#F1B030] flex items-center justify-center mx-auto mb-3 shadow-sm">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-[#1A4A75] tracking-widest uppercase block mb-1">Infrastructure</span>
              <h4 className="font-extrabold text-[#1A4A75] text-sm sm:text-base">AEON Infra Solutions</h4>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}