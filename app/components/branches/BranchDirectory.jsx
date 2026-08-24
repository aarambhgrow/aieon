'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Building2, ArrowUpRight, Search, MapPin } from 'lucide-react';

const BRANCHES = [
  { id: 'ahmedabad', location: 'Ahmedabad', status: 'Head Office', contact: '+91 (079) 2345 6789', region: 'Central Grid' },
  { id: 'vadodara', location: 'Vadodara', status: 'Branch', contact: '+91 (0265) 2345 6790', region: 'Central-South Grid' },
  { id: 'surat', location: 'Surat', status: 'Branch', contact: '+91 (0261) 2345 6791', region: 'Southern Corridor' },
  { id: 'chikhali', location: 'Chikhali', status: 'Branch', contact: '+91 (02634) 2345 6792', region: 'Navsari Route' },
  { id: 'rajkot', location: 'Rajkot', status: 'Branch', contact: '+91 (0281) 2345 6793', region: 'Saurashtra Hub' },
  { id: 'bhuj', location: 'Bhuj', status: 'Branch', contact: '+91 (02832) 2345 6794', region: 'Kutch Sector' },
];

export default function BranchDirectory() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBranches = BRANCHES.filter((b) => 
    b.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-12 sm:py-24 lg:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Framer Motion */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
            <span className="text-[#1A4A75] text-[10px] font-bold tracking-widest uppercase">
              Directory Listing
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1A4A75] tracking-tight">
            Branch <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">Directory</span>
          </h2>
        </motion.div>

        {/* Interactive Search Filter Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-md mx-auto mb-6 sm:mb-8 relative"
        >
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4 text-[#1A4A75]" />
          </div>
          <input
            type="text"
            placeholder="Search location, status, or grid..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-md text-sm font-medium text-[#0F2D4A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F1B030]/50 focus:border-[#1A4A75] transition-all shadow-sm"
          />
        </motion.div>

        {/* Directory Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-slate-50 border border-slate-200 rounded-md overflow-hidden shadow-lg"
        >
          {/* Mobile Responsive Cards (Visible on Mobile Only - No Horizontal Scroll) */}
          <div className="block sm:hidden divide-y divide-slate-200">
            {filteredBranches.length > 0 ? (
              filteredBranches.map((b, idx) => (
                <motion.div 
                  key={b.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="p-4 bg-white space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Link href={`/contact/${b.id}`} className="flex items-center gap-2.5 font-bold text-[#0F2D4A] text-sm">
                      <div className="w-8 h-8 rounded-md bg-slate-50 border border-slate-200 text-[#1A4A75] flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <span className="truncate">{b.location}</span>
                    </Link>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase shrink-0 ${b.status === 'Head Office' ? 'bg-[#F1B030]/20 text-[#0F2D4A] border border-[#F1B030]/30' : 'bg-slate-200 text-slate-700'}`}>
                      {b.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                    <span className="flex items-center gap-1 font-semibold text-slate-700">
                      <MapPin className="w-3.5 h-3.5 text-[#F1B030] shrink-0" /> {b.region}
                    </span>
                    <span className="font-mono text-slate-500 text-[11px]">{b.contact}</span>
                  </div>

                  <div className="pt-2 flex justify-end border-t border-slate-100">
                    <Link 
                      href={`/contact`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1A4A75] active:text-[#0F2D4A]"
                    >
                      Connect <ArrowUpRight className="w-3.5 h-3.5 text-[#F1B030]" />
                    </Link>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="py-10 text-center text-slate-400 text-sm font-medium">
                No matching branch nodes found.
              </div>
            )}
          </div>

          {/* Desktop Table View (Preserved Desktop Code - Hidden on Mobile) */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#0F2D4A] text-white text-xs font-bold tracking-wider uppercase">
                  <th className="py-5 px-6 sm:px-8">Location</th>
                  <th className="py-5 px-6 sm:px-8">Status</th>
                  <th className="py-5 px-6 sm:px-8">Grid Region</th>
                  <th className="py-5 px-6 sm:px-8">Contact Info</th>
                  <th className="py-5 px-6 sm:px-8 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm font-medium text-slate-700">
                {filteredBranches.length > 0 ? (
                  filteredBranches.map((b, idx) => (
                    <motion.tr 
                      key={b.id}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="hover:bg-slate-100/70 transition-colors group"
                    >
                      <td className="py-5 px-6 sm:px-8 font-bold text-[#0F2D4A]">
                        <Link href={`/contact/${b.id}`} className="flex items-center gap-3 hover:text-[#1A4A75] transition-colors">
                          <div className="w-8 h-8 rounded-md bg-white border border-slate-200 text-[#1A4A75] flex items-center justify-center shadow-xs shrink-0 group-hover:border-[#1A4A75] transition-colors">
                            <Building2 className="w-4 h-4" />
                          </div>
                          <span className="truncate">{b.location}</span>
                        </Link>
                      </td>
                      <td className="py-5 px-6 sm:px-8">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase whitespace-nowrap ${b.status === 'Head Office' ? 'bg-[#F1B030]/20 text-[#0F2D4A] border border-[#F1B030]/30' : 'bg-slate-200 text-slate-700'}`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="py-5 px-6 sm:px-8 text-xs font-semibold text-slate-600 flex items-center gap-1.5 pt-6">
                        <MapPin className="w-3.5 h-3.5 text-[#F1B030]" /> {b.region}
                      </td>
                      <td className="py-5 px-6 sm:px-8 font-mono text-slate-500 text-xs sm:text-sm">
                        {b.contact}
                      </td>
                      <td className="py-5 px-6 sm:px-8 text-right">
                        <Link 
                          href={`/contact`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#1A4A75] hover:text-[#0F2D4A] whitespace-nowrap group-hover:underline"
                        >
                          Connect <ArrowUpRight className="w-3.5 h-3.5 text-[#F1B030]" />
                        </Link>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="py-12 text-center text-slate-400 text-sm font-medium">
                      No matching branch nodes found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </section>
  );
}