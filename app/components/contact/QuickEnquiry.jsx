'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Mail,
  MapPin,
  ExternalLink,
  ShieldCheck,
  Compass,
  Building2,
  ArrowUpRight
} from 'lucide-react';

export default function QuickEnquiry() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <section className="py-24 lg:py-16 text-[#1A4A75] relative overflow-hidden border-b border-slate-200">

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('/images/form-bg.jpg')" }}
      />

      {/* Light Overlay Layer to ensure text readability over your photo */}
      <div className="absolute inset-0 bg-slate-50/90 pointer-events-none" />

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
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          {/* Minimal Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A4A75]/10 border border-[#1A4A75]/20 mb-5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#F1B030]" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#1A4A75]">
              Strategic Industrial Partnership
            </span>
          </div>

          {/* Compact Refined Headline */}
          <motion.h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A4A75] tracking-tight leading-snug"
          >
            Initiate Your Next{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1A4A75] via-[#DFA01F] to-[#F1B030]">
              Big Venture
            </span>
          </motion.h2>

          {/* Short Description */}
          <motion.p
            className="text-xs sm:text-sm font-medium text-[#64748B] mt-4 leading-relaxed max-w-xl mx-auto"
          >
            Connect directly with our engineering desk or navigate to our corporate command center in Ahmedabad for elite machinery solutions.
          </motion.p>
        </motion.div>

        {/* Unique Bento-Grid Architecture Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-6xl mx-auto">

          {/* Bento Box 1: Headquarters & Live Interactive Map (Col 5) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            {/* HQ Info Card */}
            <div className="bg-[#1A4A75] text-white border border-slate-200/20 rounded-md p-8 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#F1B030]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 text-[#F1B030] border border-white/20">
                  Command Center
                </span>
                <div className="w-10 h-10 rounded-md bg-[#F1B030]/20 border border-[#F1B030]/40 text-[#F1B030] flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
              </div>

              <h4 className="text-xs font-bold text-white mb-2">
                Ahmedabad Headquarters
              </h4>
              <p className="text-[10px] text-slate-200 font-medium leading-relaxed mb-6 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F1B030] shrink-0 mt-0.5" />
                <span>A/7, Ratna Business Hub, Opp. BP Petrol Pump, Sanathal Changodar Road, Navapura, Ahmedabad – 382210, Gujarat</span>
              </p>

              <div className="space-y-3 pt-4 border-t border-white/15">
                <a href="tel:+919913478044" className="flex items-center gap-3 text-xs text-slate-200 hover:text-[#F1B030] transition-colors p-2 rounded-xl hover:bg-white/10">
                  <div className="w-7 h-7 rounded-md bg-white/10 text-[#F1B030] flex items-center justify-center">
                    <PhoneCall className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold">+91 99134 78044</span>
                </a>
                <a href="mailto:info@aimsgroup.com" className="flex items-center gap-3 text-xs text-slate-200 hover:text-[#F1B030] transition-colors p-2 rounded-xl hover:bg-white/10">
                  <div className="w-7 h-7 rounded-md bg-white/10 text-[#F1B030] flex items-center justify-center">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold">info@aimsgroup.com</span>
                </a>
              </div>
            </div>

            {/* Live Map Bento Card */}
            <div className="bg-white border border-slate-200 rounded-md p-5 shadow-xl flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#1A4A75]" />
                  <span className="text-xs font-bold text-[#1A4A75] uppercase tracking-wider">Global Location</span>
                </div>
                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Live Feed
                </span>
              </div>

              <div className="w-full h-40 rounded-md overflow-hidden border border-slate-200 relative group/map">
                <iframe
                  title="Aims Group Head Office Map Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.5!2d72.45!3d23.01!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAwJzM2LjAiTiA3MsKwMjcnMDAuMCJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale contrast-105 group-hover/map:grayscale-0 transition-all duration-700"
                ></iframe>

                <a
                  href="https://maps.google.com/?q=Ratna+Business+Hub+Sanathal+Changodar+Road+Ahmedabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 bg-[#1A4A75] text-white text-[10px] font-bold px-3 py-1.5 rounded-md shadow-lg flex items-center gap-1.5 border border-white/20 hover:bg-[#F1B030] hover:text-[#1A4A75] transition-all"
                >
                  <span>Open Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Bento Box 2: Ultra-Sleek Glassmorphic Form Card (Col 7) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 bg-white/95 backdrop-blur-md border border-slate-200 rounded-md p-8 sm:p-10 shadow-2xl shadow-slate-200/50 flex flex-col justify-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F1B030] to-transparent" />

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-16"
                >
                  <div className="w-20 h-20 rounded-md bg-[#F1B030]/20 text-[#1A4A75] flex items-center justify-center mx-auto mb-6 border border-[#F1B030]/40 shadow-xl">
                    <CheckCircle2 className="w-10 h-10 text-[#1A4A75]" />
                  </div>
                  <h4 className="text-xs font-bold text-[#1A4A75] mb-2">
                    Enquiry Transmitted Successfully
                  </h4>
                  <p className="text-[10px] text-[#64748B] font-medium max-w-sm mx-auto leading-relaxed mb-8">
                    Your specifications have been logged securely. Our lead technical engineer will review and reach out within 2 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-3 rounded-md bg-slate-100 hover:bg-[#1A4A75] text-[#1A4A75] hover:text-white text-xs font-bold transition-all border border-slate-200 shadow-sm cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div>
                      <h4 className="text-xs font-bold text-[#1A4A75]">
                        Priority Inquiry Portal
                      </h4>
                      <p className="text-[10px] text-[#64748B] font-medium">Direct connection to our senior sales &amp; engineering desk.</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Encrypted Form</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-widest mb-2">
                        Full Name <span className="text-[#F1B030]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        className="w-full px-4 py-3.5 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] placeholder:text-slate-400 focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-widest mb-2">
                        Corporate Email <span className="text-[#F1B030]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        className="w-full px-4 py-3.5 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] placeholder:text-slate-400 focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-widest mb-2">
                        Mobile Number <span className="text-[#F1B030]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3.5 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] placeholder:text-slate-400 focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-widest mb-2">
                        Product / Service Line <span className="text-[#F1B030]">*</span>
                      </label>
                      <select
                        required
                        className="w-full px-4 py-3.5 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-sm cursor-pointer"
                      >
                        <option value="">Select Requirement Line</option>
                        <option value="lt">L&amp;T Construction Equipment</option>
                        <option value="komatsu">Komatsu Equipment</option>
                        <option value="propel">Propel Industries</option>
                        <option value="exxon">ExxonMobil Lubricants</option>
                        <option value="ascenso">ASCENSO Tyres</option>
                        <option value="ev">PROPEL EV</option>
                        <option value="service">Maintenance &amp; Field Service</option>
                        <option value="spare">OEM Spare Parts</option>
                        <option value="other">General Industrial Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-widest mb-2">
                      Project Specification Details <span className="text-[#F1B030]">*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Enter equipment model numbers, project site, or specific technical requirements..."
                      className="w-full px-4 py-3.5 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] placeholder:text-slate-400 focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-sm resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1A4A75] hover:bg-[#1A4A75]/90 text-white py-4 rounded-md font-extrabold text-xs uppercase tracking-widest shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-75 mt-4"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Transmitting Data...</span>
                      </span>
                    ) : (
                      <>
                        <span>Submit Priority Requirement</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F1B030] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}