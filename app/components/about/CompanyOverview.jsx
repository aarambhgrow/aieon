'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function CompanyOverview() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A4A75]/10 border border-[#1A4A75]/20 text-[#1A4A75] text-[11px] sm:text-[12px] font-semibold tracking-widest uppercase mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
            03. Company Overview
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[26px] sm:text-[32px] lg:text-[40px] font-extrabold text-[#1A4A75] tracking-tight mb-4 leading-[1.15]"
          >
            Who We Are &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">
              Our Approach
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[13px] sm:text-[15px] text-[#64748B] font-medium leading-relaxed"
          >
            Delivering dependable equipment and customized industrial solutions through trusted partnerships and technical excellence.
          </motion.p>
        </div>

        {/* Asymmetric Bento Layout: 1 Spotlight Card + 2 Core Content Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Spotlight Dark Card (Left 5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 bg-[#0F2D4A] text-white p-6 sm:p-10 rounded-md shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <span className="text-[#F1B030] text-[11px] font-semibold tracking-[0.2em] uppercase block mb-3">
                Core Philosophy
              </span>
              <h3 className="text-[22px] sm:text-[24px] lg:text-[28px] font-extrabold tracking-tight mb-4 text-white leading-tight">
                Driven By Quality & Trust
              </h3>
              <p className="text-[13px] sm:text-[14px] lg:text-[15px] text-[#E2E8F0] leading-relaxed font-normal">
                We are a professionally driven organization focused on delivering dependable equipment and industrial solutions through trusted partnerships, experienced people and customer-focused support.
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-[12px] sm:text-[14px] font-semibold text-[#F1B030] hover:text-[#DFA01F] transition-colors group"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Secondary Content Cards Grid (Right 7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-7 flex flex-col gap-6 justify-between"
          >
            {/* Strategy Card 1 */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 sm:p-8 rounded-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between flex-1">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[#1A4A75]/10 text-[#1A4A75] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5 text-[#1A4A75]" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#1A4A75] uppercase tracking-wider block mb-1">
                    01. Foundation
                  </span>
                  <h4 className="text-[14px] sm:text-[16px] font-bold text-[#1A4A75] mb-2">
                    Professional Organization
                  </h4>
                  <p className="text-[12px] sm:text-[13px] text-[#64748B] leading-relaxed font-normal">
                    Built upon experienced personnel, dedicated account management, and an uncompromising commitment to customer success across all active projects.
                  </p>
                </div>
              </div>
            </div>

            {/* Strategy Card 2 */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 sm:p-8 rounded-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between flex-1">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[#1A4A75]/10 text-[#1A4A75] flex items-center justify-center shrink-0 mt-1">
                  <ArrowRight className="w-5 h-5 text-[#1A4A75]" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#1A4A75] uppercase tracking-wider block mb-1">
                    02. Strategic Execution
                  </span>
                  <h4 className="text-[14px] sm:text-[16px] font-bold text-[#1A4A75] mb-2">
                    Operational Excellence
                  </h4>
                  <p className="text-[12px] sm:text-[13px] text-[#64748B] leading-relaxed font-normal">
                    Our approach combines product quality, technical expertise and responsive service to help businesses operate with greater confidence and efficiency.
                  </p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
