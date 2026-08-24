'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function WhyAeon() {
  const reasons = [
    { title: "Trusted Brand Partnerships", desc: "Collaborating with global engineering leaders to deliver uncompromising reliability." },
    { title: "Experienced Professionals", desc: "Industry veterans dedicated to solving complex operational challenges." },
    { title: "Reliable Product Support", desc: "Unwavering assistance to ensure maximum uptime for your fleet." },
    { title: "Genuine Spare Parts", desc: "Authentic components engineered for durability and peak performance." },
    { title: "Customer-Focused Service", desc: "Tailored solutions built entirely around your business goals." },
    { title: "Growing Regional Presence", desc: "Expanding operational footprints to serve you closer to home." }
  ];

  return (
    <section className="py-16 sm:py-16 bg-white relative overflow-hidden">
      
      {/* Full Background Industrial Image Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: "url('/images/business-industrial.jpg')",
        }}
      />

      {/* Light Gradient Overlay for crisp legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white/95 pointer-events-none" />

      {/* Background ambient lighting glow matching logo accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[150px] sm:h-[200px] bg-[#1a4a75]/5 blur-[90px] sm:blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[#1a4a75] text-[11px] font-semibold tracking-wide mb-3">
            <CheckCircle2 className="w-3 h-3 text-[#F1B030]" />
            <span>Why Choose Us</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1a4a75] tracking-tight mb-3 leading-snug">
            Why Businesses Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">AEON</span>
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-relaxed">
            Built on a foundation of trust, quality workmanship, and customer-first values.
          </p>
        </motion.div>

        {/* Premium Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Spotlight Hero Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5 bg-gradient-to-br from-[#1a4a75] to-[#0f2d4a] p-8 sm:p-10 rounded-2xl text-white flex flex-col justify-between shadow-lg relative overflow-hidden group"
          >
            {/* Ambient internal lighting */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-[#F1B030]/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#F1B030]/20 text-[#F1B030] text-[10px] font-black tracking-widest mb-6 border border-[#F1B030]/30">
                EXCELLENCE STANDARD
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-4 text-white leading-snug">
                Engineered for Long-Term Operational Success
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                We combine industry expertise, elite brand partnerships, and unmatched dedication to keep your heavy-duty projects moving forward seamlessly.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center text-[#F1B030] text-xs sm:text-sm font-semibold group-hover:translate-x-1 transition-transform cursor-pointer">
              Discover our commitment <ArrowRight className="w-4 h-4 ml-2" />
            </div>
          </motion.div>

          {/* Right Column: Staggered Interactive Modern List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {reasons.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white/90 backdrop-blur-sm border border-slate-200/90 p-5 rounded-2xl hover:border-[#F1B030]/60 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between group relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-black tracking-widest text-[#1a4a75]/40 group-hover:text-[#F1B030] transition-colors">
                      0{idx + 1}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-slate-300 group-hover:text-[#1a4a75] transition-colors" />
                  </div>
                  <h4 className="text-sm font-bold text-[#1a4a75] mb-1">{item.title}</h4>
                  <p className="text-slate-500 text-[11px] leading-relaxed">{item.desc}</p>
                </div>

                {/* Bottom Underline Accent */}
                <div className="absolute bottom-0 left-5 right-5 h-1 bg-slate-100 rounded-full overflow-hidden mt-4">
                  <div className="w-full h-full bg-[#F1B030] scale-x-75 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center" />
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}