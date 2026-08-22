'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, PhoneCall, CheckCircle2 } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-4 sm:py-6 bg-transparent relative overflow-hidden w-full">
      
      {/* Maximum full-width wrapper with zero horizontal padding for total screen edge coverage */}
      <div className="w-full px-0 relative z-10">
        
        {/* Full-width container box spanning edge-to-edge with responsive padding and background image */}
        <div 
          className="bg-cover bg-center border-y border-slate-800/80 px-4 sm:px-8 lg:px-16 py-6 sm:py-8 shadow-2xl relative overflow-hidden w-full"
          style={{ backgroundImage: "url('/images/business-industrial.jpg')" }}
        >
          
          {/* Dark overlay to ensure contrast and readability over the background image */}
          <div className="absolute inset-0 bg-[#0d2338]/85 backdrop-blur-[2px] pointer-events-none" />

          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-sm blur-[100px] pointer-events-none z-10" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-600/10 rounded-sm blur-[80px] pointer-events-none z-10" />

          <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-20">
            
            {/* Left Side: Editorial Layout */}
            <div className="lg:col-span-8 text-center lg:text-left">
              
              {/* Badge & Quick Ticker */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-2.5">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-[#F1B030] text-[10px] sm:text-[11px] font-semibold tracking-wide shadow-sm"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Let's Build Together</span>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="hidden sm:inline-flex items-center gap-1.5 text-slate-400 text-[11px] font-medium"
                >
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>Response in &lt; 24h</span>
                </motion.div>
              </div>

              {/* Headline */}
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight mb-2 text-white leading-snug"
              >
                Ready to Move Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#DFA01F] to-[#F1B030]">Business Forward?</span>
              </motion.h2>

              {/* Description */}
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-slate-300 text-[11px] sm:text-xs font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0"
              >
                Connect with our team for the right equipment, service and industrial solution tailored to your operational requirements.
              </motion.p>
            </div>
            
            {/* Right Side: Floating Interactive Terminal Block */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="w-full sm:max-w-md lg:max-w-none bg-slate-900/80 border border-slate-700/80 rounded-md p-4 sm:p-5 shadow-inner flex flex-col justify-between gap-3.5 backdrop-blur-md"
              >
                <div>
                  <span className="text-[10px] font-mono text-amber-400/80 tracking-widest uppercase block mb-0.5">Direct Connect</span>
                  <p className="text-slate-300 text-[11px] sm:text-xs font-medium">Speak directly with our industrial engineers for customized equipment solutions.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-800/80">
                  <Link 
                    href="/contact" 
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#F1B030] hover:bg-amber-400 text-[#03070C] px-4 py-2.5 rounded-md font-bold text-[11px] sm:text-xs shadow-md transition-all duration-300 group"
                  >
                    <span>Connect Now</span> 
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link 
                    href="/contact" 
                    className="inline-flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/80 px-3.5 py-2.5 rounded-xl font-semibold text-[11px] sm:text-xs transition-all duration-300"
                  >
                    <PhoneCall className="w-3 h-3 text-[#F1B030]" />
                    <span>Inquire</span>
                  </Link>
                </div>
              </motion.div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}