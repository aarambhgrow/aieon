'use client';

import { motion } from 'framer-motion';
import { Award, Sparkles } from 'lucide-react';

// Real awards/certificates to be supplied by the client.
// Shape once populated: { image: '/images/...', title: '...', year: '...' }
const AWARDS = [];

export default function AwardsRecognition() {
  const hasAwards = AWARDS.length > 0;

  return (
    <section className="relative py-20 sm:py-28 border-b border-slate-200 overflow-hidden bg-white">
      
      {/* Light, clean architectural grid / trophy pattern background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-[0.06]"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1567427017947-545c5f2d16ad?q=80&w=2000&auto=format&fit=crop')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/70 to-white/95 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14 sm:mb-18"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#F1B030]" />
            <span className="text-[#1A4A75] text-[10px] font-bold tracking-[0.25em] uppercase">
              Accolades & Distinctions
            </span>
          </div>

          <h2 className="font-[family-name:var(--font-fraunces)] text-[#0f2d4a] text-3xl sm:text-4xl tracking-tight mb-3">
            Milestones Worth Celebrating
          </h2>

          <p className="font-[family-name:var(--font-inter)] text-slate-600 text-[13px] sm:text-[14px] leading-relaxed">
            Recognitions, certifications, and industry honors marking our unwavering dedication to quality craftsmanship.
          </p>
        </motion.div>

        {hasAwards ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AWARDS.map((a, idx) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden hover:border-[#F1B030]/60 hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-[4/3] bg-slate-50 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-[#0f2d4a] font-bold text-sm mb-1">{a.title}</h3>
                  <span className="text-[#F1B030] text-xs font-bold tracking-wide">{a.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Polished empty state with matching light background aesthetics */
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                className="rounded-2xl border border-dashed border-slate-300 bg-white/70 backdrop-blur-sm aspect-[4/3] flex flex-col items-center justify-center gap-3 text-slate-400 hover:border-[#1A4A75]/30 transition-colors"
              >
                <Award className="w-7 h-7 text-slate-300" strokeWidth={1.5} />
                <span className="text-[11px] font-medium tracking-wide text-slate-500">
                  Award details coming soon
                </span>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}