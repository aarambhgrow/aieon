'use client';

import { motion } from 'framer-motion';
import { Phone, MessageSquare, Mail, ArrowUpRight, Sparkles } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export default function ContactChannels() {
  const { currentCompany } = useCompany();

  const QUICK_CONTACTS = [
    {
      title: 'Direct Telephony Line',
      value: currentCompany.contactPhone,
      detail: `Speak directly with our ${currentCompany.shortName} technical dispatch center.`,
      icon: Phone,
      action: `tel:${currentCompany.contactPhone.replace(/\s+/g, '')}`,
      badge: '24/7 HELPLINE',
      actionLabel: 'Call Dedicated Line',
    },
    {
      title: 'WhatsApp Rapid Desk',
      value: currentCompany.contactPhone,
      detail: 'Instant equipment quotation, parts inventory checks, and spec sheets.',
      icon: MessageSquare,
      action: `https://wa.me/${currentCompany.contactPhone.replace(/[^0-9]/g, '')}`,
      badge: 'RAPID MESSAGING',
      actionLabel: 'Start WhatsApp Chat',
    },
    {
      title: 'Corporate Email Dispatch',
      value: currentCompany.contactEmail,
      detail: 'Formal tender submissions, commercial proposals, and procurement audits.',
      icon: Mail,
      action: `mailto:${currentCompany.contactEmail}`,
      badge: `${currentCompany.shortName.toUpperCase()}`,
      actionLabel: 'Transmit Email',
    },
  ];

  return (
    <section id="channels" className="py-16 sm:py-24 bg-slate-50 text-[#07131D] relative overflow-hidden border-b border-slate-200 scroll-mt-28">

      {/* Blueprint Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000004_1px,transparent_1px),linear-gradient(to_bottom,#00000004_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-4 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>COMMUNICATION CHANNELS // DIRECT DESK</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-4">
            Priority Channels <br />
            <span className="text-[#D97706]">For Immediate Response</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
            Reach our engineering and sales coordinators through direct telephony, rapid WhatsApp dispatch, or encrypted corporate email.
          </p>
        </motion.div>

        {/* Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {QUICK_CONTACTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="bg-white border border-slate-200/90 hover:border-[#D97706]/40 rounded-sm p-8 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D97706] bg-amber-50 border border-amber-200/60 px-3 py-1 rounded-full">
                      {item.badge}
                    </span>

                    <div className="w-12 h-12 rounded-sm bg-slate-50 border border-slate-200 flex items-center justify-center text-[#07131D] group-hover:bg-[#07131D] group-hover:text-[#F1B030] transition-colors shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-2">
                    {item.title}
                  </h3>

                  <div className="text-base sm:text-lg font-mono font-bold text-[#07131D] mb-3 break-all">
                    {item.value}
                  </div>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {item.detail}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <a
                    href={item.action}
                    target={item.action.startsWith('http') ? '_blank' : undefined}
                    rel={item.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center justify-between w-full px-5 py-3 rounded-full bg-slate-50 hover:bg-[#07131D] text-[#07131D] hover:text-[#F1B030] border border-slate-200 text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
