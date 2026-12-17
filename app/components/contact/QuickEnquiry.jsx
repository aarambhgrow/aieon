'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  Building2,
  Send,
  Phone,
  Mail,
  Sparkles,
} from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export default function QuickEnquiry() {
  const { currentCompanyId, currentCompany, allCompanies } = useCompany();
  const [prevCompanyId, setPrevCompanyId] = useState(currentCompanyId);
  const [formCompanyId, setFormCompanyId] = useState(currentCompanyId);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (currentCompanyId !== prevCompanyId) {
    setPrevCompanyId(currentCompanyId);
    setFormCompanyId(currentCompanyId);
  }

  const selectedCompanyName =
    allCompanies.find((c) => c.id === formCompanyId)?.name || currentCompany.name;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <section id="quick-enquiry" className="py-16 sm:py-24 text-[#07131D] relative overflow-hidden border-b border-slate-200 bg-white scroll-mt-28">

      {/* Blueprint Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000004_1px,transparent_1px),linear-gradient(to_bottom,#00000004_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-4 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>COMMERCIAL &amp; ENGINEERING CONSULTATION</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-4">
            Request Equipment Quotes &amp; <br />
            <span className="text-[#D97706]">Field Engineering Support</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            Fill in your project specifications below for heavy machinery purchase, preventive maintenance contracts, ExxonMobil lubricants supply, or crushing plant sizing.
          </p>
        </motion.div>

        {/* 2-Column Split: Division HQ Card vs Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Division Headquarters Profile Card */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 rounded-sm bg-[#07131D] text-white shadow-2xl relative overflow-hidden border border-white/10"
          >
            {/* Tech Corner Accents */}
            <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-[#F1B030] z-20 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-[#F1B030] z-20 pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#F1B030] text-[10px] font-mono font-bold tracking-widest uppercase mb-6 border border-white/15">
                <Building2 className="w-3.5 h-3.5" />
                <span>{currentCompany.type} {"// HQ PROFILE"}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-tight text-white mb-3">
                {currentCompany.name}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal mb-8">
                {currentCompany.subtitle}
              </p>

              {/* Contact Credentials List */}
              <div className="space-y-4 text-xs text-slate-200 pt-6 border-t border-white/15">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F1B030] shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-slate-300">{currentCompany.address}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F1B030] shrink-0" />
                  <a href={`tel:${currentCompany.contactPhone.replace(/\s+/g, '')}`} className="font-mono hover:text-[#F1B030] font-bold text-sm text-white">
                    {currentCompany.contactPhone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F1B030] shrink-0" />
                  <a href={`mailto:${currentCompany.contactEmail}`} className="font-mono hover:text-[#F1B030] font-bold text-sm text-white">
                    {currentCompany.contactEmail}
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Status Chip */}
            <div className="pt-8 border-t border-white/15 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>STATEWIDE GUJARAT</span>
              <span className="text-[#F1B030] font-bold">ISO 9001:2015 AUDITED</span>
            </div>
          </motion.div>

          {/* Right Column: High-Performance Enquiry Form */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-slate-50 border border-slate-200/90 rounded-sm p-8 sm:p-10 shadow-lg flex flex-col justify-between"
          >
            {submitted ? (
              <div className="text-center py-16 px-4 my-auto">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5 shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-2">
                  Enquiry Logged Successfully
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mb-6">
                  Your enquiry has been dispatched directly to the engineering and commercial leads at <strong>{selectedCompanyName}</strong>. An engineer will respond within 4 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="bg-[#07131D] hover:bg-[#1A4A75] text-[#F1B030] px-7 py-3 rounded-full font-heading font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                >
                  Submit Another Technical Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Target Division Selector Field */}
                <div>
                  <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#07131D] mb-1.5">
                    Target Enterprise Division *
                  </label>
                  <select
                    value={formCompanyId}
                    onChange={(e) => setFormCompanyId(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm font-semibold text-[#07131D] focus:outline-none focus:ring-2 focus:ring-[#F1B030] focus:border-[#07131D] shadow-xs cursor-pointer"
                  >
                    {allCompanies.map((comp) => (
                      <option key={comp.id} value={comp.id}>
                        {comp.tag} — {comp.name}
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    Your enquiry routes directly to the designated division lead.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#07131D] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Shah"
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-[#07131D] focus:outline-none focus:ring-2 focus:ring-[#F1B030] focus:border-[#07131D] shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#07131D] mb-1.5">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gujarat Infra Ltd"
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-[#07131D] focus:outline-none focus:ring-2 focus:ring-[#F1B030] focus:border-[#07131D] shadow-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#07131D] mb-1.5">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-[#07131D] focus:outline-none focus:ring-2 focus:ring-[#F1B030] focus:border-[#07131D] shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#07131D] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="rajesh@company.com"
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-[#07131D] focus:outline-none focus:ring-2 focus:ring-[#F1B030] focus:border-[#07131D] shadow-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#07131D] mb-1.5">
                    Requirement &amp; Equipment Specifications *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide details of machine tonnage, excavator model, lubrication viscosity requirements, or aggregate plant output..."
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-[#07131D] focus:outline-none focus:ring-2 focus:ring-[#F1B030] focus:border-[#07131D] shadow-xs"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#07131D] hover:bg-[#1A4A75] text-[#F1B030] py-4 rounded-full font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Dispatching...' : 'Submit Priority Engineering Enquiry'}</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
