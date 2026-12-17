'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useCompany } from '../../context/CompanyContext';

export default function WhyAeon() {
  const { currentCompany } = useCompany();

  // Dynamic reasons tailored to the company
  const getReasons = () => {
    switch (currentCompany.id) {
      case 'aims-sales':
        return [
          { title: 'Authorized Dealerships', desc: 'Direct partnership with Komatsu and L&T for machinery and warranty assurance.' },
          { title: 'Certified Field Engineers', desc: 'Factory-trained technicians providing prompt 24/7 on-site repair assistance.' },
          { title: 'Genuine OEM Spare Parts', desc: 'Large inventory of authentic filters, hoses, teeth, and undercarriages.' },
          { title: 'Comprehensive AMCs', desc: 'Structured preventive maintenance contracts to avoid unexpected machine stoppages.' },
          { title: 'Hydraulic & Engine Rebuilds', desc: 'State-of-the-art diagnostic workshops for complex mechanical restorations.' },
          { title: 'Statewide Rapid Dispatch', desc: 'Mobile service vans reaching remote mine sites and highway projects quickly.' },
        ];
      case 'aims-corp':
        return [
          { title: 'Authorized ExxonMobil Partner', desc: 'Authentic world-class lubricants backed directly by ExxonMobil warranty.' },
          { title: 'Mobil ServSM Fluid Testing', desc: 'Advanced laboratory analysis of oil samples to prevent component failure.' },
          { title: 'Friction & Energy Reduction', desc: 'High-performance synthetic fluids engineered to cut operating power consumption.' },
          { title: 'Extended Oil Drain Intervals', desc: 'Formulated to last longer, reducing oil procurement volume and waste.' },
          { title: 'Specialized Industrial Audits', desc: 'On-site technical surveys identifying optimal lubricants for each machine.' },
          { title: 'Reliable Bulk Supply Chain', desc: 'Rapid 24h delivery of barrels, pails, and bulk tankers across Gujarat.' },
        ];
      case 'aeon-infra':
        return [
          { title: 'Propel Crushing Leadership', desc: 'Heavy-duty jaw, cone, and VSI crushers built for hard rock and manufactured sand.' },
          { title: 'ASCENSO OTR Engineering', desc: 'Mud-breaker technology and cut-resistant compounds for severe mining terrain.' },
          { title: 'PROPEL EV Commercial Haulage', desc: 'Pioneering heavy battery-electric dump trucks with zero fuel costs.' },
          { title: 'Turnkey Quarry Feasibility', desc: 'Complete plant sizing, flowsheet design, and site commissioning services.' },
          { title: 'Eco-Friendly Technologies', desc: 'Sand washing and wet classification plants reducing water consumption.' },
          { title: 'Dedicated Field Response', desc: 'Full spare parts and technical service teams stationed across Gujarat.' },
        ];
      default:
        return [
          { title: 'Integrated Group Ecosystem', desc: 'Comprehensive coverage from heavy earthmovers to fluids, crushers, and clean EV mobility.' },
          { title: 'Elite Brand Partnerships', desc: 'Collaborating with global powerhouses Komatsu, L&T, ExxonMobil, Propel, and ASCENSO.' },
          { title: 'Dependable Service Standards', desc: 'Unwavering technical assistance ensuring maximum uptime for client operations.' },
          { title: 'Genuine Spare Parts Security', desc: 'Extensive regional warehouse depots guaranteeing component authenticity.' },
          { title: 'Customer-Centric Governance', desc: 'Ethical, transparent business practices tailored around client operational goals.' },
          { title: 'Expanding Regional Footprint', desc: 'Six strategic locations across Gujarat serving you closer to your project sites.' },
        ];
    }
  };

  const reasons = getReasons();

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
      
      {/* Background Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000004_1px,transparent_1px),linear-gradient(to_bottom,#00000004_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Drops in from Top */}
        <motion.div 
          key={`${currentCompany.id}-why-header`}
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-2.5 font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" />
            <span>OPERATIONAL EXCELLENCE</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-3 leading-tight">
            Why Businesses Choose <span className="text-[#D97706]">{currentCompany.shortName}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            Built on a foundation of trust, engineering quality, authentic parts, and customer-first values.
          </p>
        </motion.div>

        {/* Asymmetric Layout with High-End Shapes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Spotlight Hero Card - Slides in from Left */}
          <motion.div 
            key={`${currentCompany.id}-spotlight`}
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-5 rounded-sm text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group border border-slate-200"
          >
            {/* Visual Background */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80')" }}
            />
            {/* Directional Gradient - Luminous & Visible */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#07131D]/75 via-[#0B2545]/50 to-[#1A4A75]/30" />

            {/* Corner Tech Accents */}
            <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#F1B030] z-20 pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#F1B030] z-20 pointer-events-none" />

            <div className="relative z-10 p-8 sm:p-10">
              <span className="inline-block px-3 py-1 rounded-sm bg-[#07131D]/80 text-[#F1B030] text-[10px] font-mono font-bold tracking-widest mb-6 border border-[#F1B030]/40 uppercase backdrop-blur-md">
                {currentCompany.type} {"// ASSURANCE"}
              </span>
              <h3 className="text-xl sm:text-2xl font-heading font-bold tracking-tight mb-4 text-white leading-snug">
                Engineered for Long-Term Operational Success
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-normal">
                {currentCompany.subtitle}
              </p>
            </div>

            <div className="relative z-10 p-8 sm:p-10 pt-0">
              <div className="pt-6 border-t border-white/15 flex items-center justify-between">
                <Link 
                  href="/about"
                  className="flex items-center text-[#F1B030] hover:text-[#ffc658] text-xs sm:text-sm font-heading font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform"
                >
                  <span>Learn About Governance</span> 
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <span className="text-[10px] font-mono font-bold text-slate-300 bg-white/10 px-2 py-0.5 rounded">ISO 9001:2015</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 6 Reason Cards - Slide in from Right with Stagger */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {reasons.map((item, idx) => (
              <motion.div 
                key={`${currentCompany.id}-reason-${idx}`}
                initial={{ opacity: 0, x: 70 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                whileHover={{ y: -3 }}
                className="bg-slate-50 border border-slate-200/90 p-5 rounded-sm hover:border-[#D97706] hover:bg-white transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[10px] font-mono text-[#D97706] font-bold">
                      {`0${idx + 1} // FOCUS`}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#0B2545] group-hover:text-[#D97706] transition-colors" />
                  </div>
                  <h4 className="font-heading font-bold text-[#0B2545] text-sm mb-1.5 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Official L&T Archival Heritage Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 rounded-sm bg-gradient-to-r from-[#07131D] via-[#0B2545] to-[#07131D] text-white p-6 sm:p-7 border border-white/10 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 w-80 h-full bg-[#F1B030]/10 blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#F1B030]/15 border border-[#F1B030]/30 text-[#F1B030] text-[10px] font-mono tracking-widest uppercase mb-2 font-bold">
              <span>L&amp;T &quot;RIPPLES&quot; OFFICIAL ARCHIVE // 38+ YEARS OF EXCELLENCE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-heading font-bold uppercase tracking-tight text-white mb-1.5">
              Chronicled by Larsen &amp; Toubro: An Enduring Industrial Legacy
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              From founding Amrut Group in 1986 and aggregate mining for L&amp;T ECC in Sevalia to operating Gujarat’s authorized dealership for Komatsu, L&amp;T, and ExxonMobil.
            </p>
          </div>

          <div className="relative z-10 shrink-0 flex items-center gap-3 w-full md:w-auto">
            <Link
              href="/about#heritage"
              className="w-full md:w-auto text-center px-5 py-3 rounded-sm bg-[#F1B030] hover:bg-[#DFA01F] text-[#07131D] text-xs font-mono font-bold tracking-wider uppercase transition-colors shadow-lg shadow-[#F1B030]/20 inline-flex items-center justify-center gap-2"
            >
              <span>Explore Company History</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}