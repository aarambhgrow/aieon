'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Wrench, Settings, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function ServiceEcosystem() {
  const blocks = [
    {
      step: '01',
      title: 'Authorized Equipment Acquisition',
      description: 'Engineering-led machine sizing, duty-cycle calculations, and flexible asset financing for Komatsu and L&T machinery tailored specifically to your site requirements.',
      icon: ShoppingCart,
      badge: 'Factory Authorized Acquisition',
      highlight: 'Direct OEM Dealer Pricing',
    },
    {
      step: '02',
      title: 'Certified Field Engineering & Maintenance',
      description: 'Preventive service contracts (FMC), scheduled fluid sample audits, computerized diagnostic troubleshooting, and 24/7 mobile field service vans across Gujarat.',
      icon: Wrench,
      badge: '24/7 Field Dispatch',
      highlight: '< 4-Hour Response Guarantee',
    },
    {
      step: '03',
      title: 'Computerized Genuine Spare Parts Depots',
      description: 'Over 12,000 active OEM part numbers stored in computerized regional warehouses in Ahmedabad, Vadodara, Surat, Rajkot, and Bhuj to ensure zero downtime.',
      icon: Settings,
      badge: '100% Authentic OEM Stock',
      highlight: '12,000+ Spare SKUs Stocked',
    },
  ];

  return (
    <section id="service-ecosystem" className="py-16 sm:py-24 bg-white border-b border-slate-200 overflow-hidden scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-4 font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" />
            <span>LIFECYCLE ECOSYSTEM // GUARANTEED UPTIME</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-4">
            Industrial Lifecycle Support <br />
            <span className="text-[#D97706]">Keeping Mining &amp; Fleets Operational</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            From initial machine commissioning through telemetry, preventive lubrication, and factory rebuilds, our end-to-end service ecosystem eliminates operational bottlenecks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {blocks.map((b, idx) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-slate-50 border border-slate-200/90 rounded-md p-8 flex flex-col justify-between hover:border-[#D97706]/50 hover:shadow-xl transition-all duration-300 relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-heading font-bold text-[#F1B030] tracking-wider">
                      {b.step}
                    </span>
                    <div className="w-12 h-12 rounded-md bg-white border border-slate-200 flex items-center justify-center text-[#07131D] group-hover:bg-[#07131D] group-hover:text-[#F1B030] transition-colors shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full bg-white text-[#07131D] text-[10px] font-mono font-bold uppercase tracking-wider mb-3 border border-slate-200">
                    {b.badge}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-3">
                    {b.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {b.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono font-bold text-[#D97706]">
                  <span>{b.highlight}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#D97706] group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#07131D] hover:bg-[#1A4A75] text-[#F1B030] px-8 py-4 rounded-full font-heading font-bold text-xs uppercase tracking-wider shadow-lg transition-all hover:-translate-y-0.5"
          >
            <span>Initiate Lifecycle Service Contract</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
