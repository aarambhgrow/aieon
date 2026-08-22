'use client';

import { motion } from 'framer-motion';
import { Phone, MessageSquare, Mail, Building2, ArrowUpRight, MapPin } from 'lucide-react';

const QUICK_CONTACTS = [
  {
    title: 'Call Us Directly',
    value: '+91 99134 78044',
    detail: 'Speak with our support & sales team',
    icon: Phone,
    action: 'tel:+919913478044',
    badge: 'Direct Line'
  },
  {
    title: 'WhatsApp Chat',
    value: '+91 99134 78044',
    detail: 'Fast chat support & inquiries',
    icon: MessageSquare,
    action: 'https://wa.me/919913478044',
    badge: 'Instant'
  },
  {
    title: 'Email Us',
    value: 'info@aimsgroup.com',
    detail: 'Send your requirements anytime',
    icon: Mail,
    action: 'mailto:info@aimsgroup.com',
    badge: 'Inquiries'
  }
];

export default function ContactChannels() {
  return (
    <section className="py-20 lg:py-18 bg-gradient-to-b from-slate-50 via-white to-slate-100 text-[#1A4A75] relative overflow-hidden border-b border-slate-200">

      {/* Subtle Architectural Grid Background */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#1A4A75_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#1A4A75]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#F1B030]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full bg-[#1A4A75]/10 text-[#1A4A75] border border-[#1A4A75]/20 inline-block mb-3 shadow-sm">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A4A75] tracking-tight leading-snug">
            We&apos;re Here to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">
              Help You
            </span>
          </h2>
          <p className="text-xs sm:text-sm font-medium text-[#64748B] mt-3 px-2 leading-relaxed">

            Choose your preferred way to reach out to our team. We respond promptly to all inquiries.
          </p>
        </motion.div>

        {/* Layout Grid: Fully Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

          {/* Quick Action Cards (Call, WhatsApp, Email) */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {QUICK_CONTACTS.map((ch, idx) => {
              const Icon = ch.icon;
              return (
                <motion.a
                  key={ch.title}
                  href={ch.action}
                  target={ch.action.startsWith('http') ? '_blank' : undefined}
                  rel={ch.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white border border-slate-200/80 rounded-md p-6 sm:p-7 flex flex-col justify-between hover:border-[#F1B030] hover:shadow-2xl transition-all duration-300 group shadow-xl shadow-slate-200/50"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-md bg-[#1A4A75] text-[#F1B030] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-slate-100 text-[#1A4A75] border border-slate-200">
                        {ch.badge}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-extrabold text-[#1A4A75] mb-1">
                      {ch.title}
                    </h3>
                    <p className="text-xs font-bold text-[#1A4A75] mb-2 break-all sm:break-normal">
                      {ch.value}
                    </p>
                    <p className="text-[10px] font-medium text-[#64748B] leading-relaxed">
                      {ch.detail}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1A4A75]">
                    <span className="text-[10px] uppercase tracking-wider font-bold">Connect</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F1B030] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* Featured Headquarters Address Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-[#1A4A75] text-white border border-slate-200/20 rounded-md p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group"
          >
            {/* Subtle background shape/accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#F1B030]/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-md bg-[#F1B030] text-[#1A4A75] flex items-center justify-center shadow-md">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 text-[#F1B030] border border-white/20">
                  HQ Location
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-extrabold text-white mb-1">
                Ahmedabad Head Office
              </h3>
              <p className="text-[10px] font-medium text-slate-200 mb-6 leading-relaxed flex items-start gap-2.5 mt-2">
                <MapPin className="w-4 h-4 text-[#F1B030] shrink-0 mt-0.5" />
                <span>
                  A/7, Ratna Business Hub, Opp. BP Petrol Pump, Sanathal Changodar Road, Navapura, Ahmedabad – 382210, Gujarat
                </span>
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Ratna+Business+Hub+Sanathal+Changodar+Road+Ahmedabad"
              target="_blank"
              rel="noopener noreferrer"
              className="pt-4 border-t border-white/15 flex items-center justify-between text-xs font-bold text-[#F1B030] hover:text-white transition-colors"
            >
              <span className="text-[10px] uppercase tracking-wider font-bold">Get Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}