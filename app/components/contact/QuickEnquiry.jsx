'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  ExternalLink,
  Compass,
  Building2,
  ArrowUpRight,
  ChevronDown,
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
    <section className="py-12 sm:py-16 lg:py-20 text-[#1A4A75] relative overflow-hidden border-b border-slate-200 bg-slate-50">

      {/* Background Enhancements */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 pointer-events-none"
        style={{ backgroundImage: "url('/images/form-bg.jpg')" }}
      />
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
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A4A75]/10 border border-[#1A4A75]/20 mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#1A4A75]">
              Quick Enquiry
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A4A75] tracking-tight leading-snug">
            Let's Discuss Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1A4A75] via-[#DFA01F] to-[#F1B030]">
              Industrial Requirements
            </span>
          </h2>

          <p className="text-xs sm:text-sm font-medium text-[#64748B] mt-2.5 sm:mt-3 leading-relaxed max-w-xl mx-auto">
            Tell us about your product or service requirement and our specialized team will get back to you promptly.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-6xl mx-auto">

          {/* Left Column: Office & Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between gap-5"
          >
            {/* Head Office Card */}
            <div className="bg-[#1A4A75] text-white border border-slate-200/20 rounded-md p-6 sm:p-7 shadow-xl relative overflow-hidden group flex-1 flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#F1B030]/10 rounded-full blur-3xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 text-[#F1B030] border border-white/20">
                    Head Office
                  </span>
                  <div className="w-10 h-10 rounded-md bg-[#F1B030]/20 border border-[#F1B030]/40 text-[#F1B030] flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-extrabold text-white mb-2">
                  Ahmedabad Head Office
                </h3>

                <p className="text-xs text-slate-200 font-medium leading-relaxed flex items-start gap-2.5 mb-6">
                  <MapPin className="w-4 h-4 text-[#F1B030] shrink-0 mt-0.5" />
                  <span>
                    A/7, Ratna Business Hub, Opp. BP Petrol Pump, Sanathal Changodar Road, Navapura, Ahmedabad – 382210, Gujarat
                  </span>
                </p>
              </div>

              <div className="pt-4 border-t border-white/15">
                <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                  Direct communication details and division contacts are verified upon request.
                </p>
              </div>
            </div>

            {/* Map Card */}
            <div className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 shadow-lg flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#1A4A75]" />
                  <span className="text-xs font-extrabold text-[#1A4A75] uppercase tracking-wider">
                    Location Map
                  </span>
                </div>
                <span className="text-[10px] text-slate-600 font-bold bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                  Ahmedabad
                </span>
              </div>

              <div className="w-full h-44 sm:h-48 rounded-md overflow-hidden border border-slate-200 relative group/map">
                <iframe
                  title="AEON Infra Solutions Head Office Location"
                  src="https://www.google.com/maps?q=A/7,+Ratna+Business+Hub,+Opp.+BP+Petrol+Pump,+Sanathal+Changodar+Road,+Navapura,+Ahmedabad,+Gujarat+382210&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale contrast-105 group-hover/map:grayscale-0 transition-all duration-500"
                />

                <a
                  href="https://www.google.com/maps/search/?api=1&query=A%2F7%2C%20Ratna%20Business%20Hub%2C%20Opp.%20BP%20Petrol%20Pump%2C%20Sanathal%20Changodar%20Road%2C%20Navapura%2C%20Ahmedabad%2C%20Gujarat%20382210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-2.5 right-2.5 bg-[#1A4A75] text-white text-[10px] font-bold px-3 py-1.5 rounded-md shadow-md flex items-center gap-1.5 border border-white/20 hover:bg-[#F1B030] hover:text-[#1A4A75] transition-all"
                >
                  <span>View Map</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quick Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 bg-white backdrop-blur-md border border-slate-200/90 rounded-md p-6 sm:p-8 lg:p-10 shadow-xl shadow-slate-200/50 flex flex-col justify-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F1B030] to-transparent" />

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-12 sm:py-16"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-md bg-[#F1B030]/15 text-[#1A4A75] flex items-center justify-center mx-auto mb-5 border border-[#F1B030]/40 shadow-inner">
                    <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-[#1A4A75]" />
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#1A4A75] mb-2">
                    Enquiry Received
                  </h3>

                  <p className="text-xs text-[#64748B] font-medium max-w-sm mx-auto leading-relaxed mb-6">
                    Thank you for contacting us. Our representative will get back to you shortly with the requested information.
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-md bg-slate-100 hover:bg-[#1A4A75] text-[#1A4A75] hover:text-white text-xs font-bold transition-all border border-slate-200 shadow-xs cursor-pointer active:scale-95"
                  >
                    Submit Another Requirement
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4 sm:space-y-5"
                >
                  <div className="pb-3 border-b border-slate-100">
                    <h3 className="text-base font-extrabold text-[#1A4A75]">
                      Send an Inquiry
                    </h3>
                    <p className="text-xs text-[#64748B] font-medium mt-0.5">
                      Fill out the form below to receive detailed specs and quotes.
                    </p>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-wider mb-1.5">
                        Name <span className="text-[#F1B030]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        className="w-full px-3.5 py-2.5 sm:py-3 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] placeholder:text-slate-400 focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-wider mb-1.5">
                        Email <span className="text-[#F1B030]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        className="w-full px-3.5 py-2.5 sm:py-3 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] placeholder:text-slate-400 focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-xs"
                      />
                    </div>
                  </div>

                  {/* Mobile & Product */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-wider mb-1.5">
                        Mobile Number <span className="text-[#F1B030]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-3.5 py-2.5 sm:py-3 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] placeholder:text-slate-400 focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-wider mb-1.5">
                        Product / Division <span className="text-[#F1B030]">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          defaultValue=""
                          className="w-full px-3.5 py-2.5 sm:py-3 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-xs appearance-none cursor-pointer pr-10"
                        >
                          <option value="" disabled>
                            Select Requirement
                          </option>
                          <option value="lt">L&amp;T Construction Equipment</option>
                          <option value="komatsu">Komatsu Equipment</option>
                          <option value="propel">Propel Industries</option>
                          <option value="exxon">ExxonMobil Lubricants</option>
                          <option value="ascenso">ASCENSO Tyres</option>
                          <option value="ev">PROPEL EV</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1A4A75] uppercase tracking-wider mb-1.5">
                      Message <span className="text-[#F1B030]">*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Specify models, quantities, or key requirements..."
                      className="w-full px-3.5 py-2.5 sm:py-3 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-[#1A4A75] placeholder:text-slate-400 focus:outline-none focus:border-[#F1B030] focus:ring-2 focus:ring-[#F1B030]/20 transition-all shadow-xs resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1A4A75] hover:bg-[#153b5e] active:scale-[0.99] text-white py-3.5 rounded-md font-extrabold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-75 mt-2"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Submitting...</span>
                      </span>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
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