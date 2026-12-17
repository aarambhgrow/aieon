'use client';

import Link from 'next/link';
import BrandLogo from '../common/BrandLogo';
import {
  MapPin,
  ChevronRight,
  Phone,
  Mail,
} from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

const DIRECTORY_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Company History & Heritage', href: '/about#heritage' },
  { name: 'Services', href: '/services' },
  { name: 'Branches', href: '/branches' },
  { name: 'Contact Us', href: '/contact' },
];

export default function Footer() {
  const { currentCompany, allCompanies } = useCompany();

  return (
    <footer className="bg-[#07131D] text-slate-300 relative overflow-hidden w-full selection:bg-[#F1B030] selection:text-[#07131D] border-t border-slate-800/80">

      {/* Decorative Glow Elements */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-64 sm:h-72 bg-cover bg-center bg-no-repeat pointer-events-none opacity-10 mix-blend-luminosity"
        style={{ backgroundImage: "url('/images/f-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/4 w-56 sm:w-72 h-56 sm:h-72 bg-[#1A4A75]/15 rounded-full blur-[100px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-56 sm:w-72 h-56 sm:h-72 bg-[#F1B030]/10 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-[1500px] mx-auto relative z-10 pt-12 sm:pt-16 pb-8">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 pb-10 border-b border-slate-800/80">

          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 bg-white/[0.03] border border-white/10 p-6 rounded-sm flex flex-col justify-between space-y-4 shadow-xl backdrop-blur-md">
            <div className="space-y-3">
              <Link href="/" className="inline-block focus:outline-none">
                <BrandLogo />
              </Link>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F1B030]/15 text-[#F1B030] text-[10px] font-mono uppercase tracking-wider font-bold">
                <span>{currentCompany.type}</span> • <span>{currentCompany.shortName}</span>
              </div>

              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                {currentCompany.description}
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-white/10 text-xs">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-[#F1B030] shrink-0 mt-0.5" />
                <span>{currentCompany.address}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-[#F1B030] shrink-0" />
                <a href={`tel:${currentCompany.contactPhone.replace(/\s+/g, '')}`} className="hover:text-white font-medium">
                  {currentCompany.contactPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-[#F1B030] shrink-0" />
                <a href={`mailto:${currentCompany.contactEmail}`} className="hover:text-[#F1B030] font-medium text-[#F1B030]">
                  {currentCompany.contactEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Group Companies Portfolio Directory (No Duplicate Switcher) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#F1B030]">
              {"// GROUP ENTITIES & BRANDS"}
            </h4>
            <div className="space-y-2">
              {allCompanies.map((comp) => {
                const isSelected = currentCompany.id === comp.id;
                return (
                  <Link
                    key={comp.id}
                    href="/branches#ecosystem"
                    className={`block p-2.5 rounded-sm text-xs transition-all border ${
                      isSelected
                        ? 'bg-[#1A4A75]/60 text-white border-[#F1B030]/60 shadow-sm'
                        : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-white tracking-wide truncate">{comp.name}</span>
                      {isSelected && <span className="text-[10px] text-[#F1B030] font-mono font-bold shrink-0">Current</span>}
                    </div>
                    <span className="text-[11px] text-slate-400 block mt-0.5 font-light">{comp.focus}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#F1B030]">
              {"// QUICK LINKS"}
            </h4>
            <ul className="space-y-2 text-xs">
              {DIRECTORY_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-[#F1B030] transition-colors inline-flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F1B030]" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Selected Company Offerings */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#F1B030]">
              {`// ${currentCompany.shortName.toUpperCase()} OFFERINGS`}
            </h4>
            <div className="space-y-2">
              {currentCompany.services.slice(0, 4).map((s, idx) => (
                <Link
                  key={idx}
                  href={s.href || '/services'}
                  className="block p-2 rounded bg-white/[0.03] hover:bg-white/[0.08] transition-colors text-xs border border-white/5"
                >
                  <span className="font-semibold text-white block truncate">{s.title}</span>
                  <span className="text-[10px] text-slate-400 block">{s.category}</span>
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} <strong className="text-slate-300">{currentCompany.name}</strong> • Part of AIMS Group of Companies. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-slate-400">
            <Link href="/about" className="hover:text-white transition-colors">
              About Governance
            </Link>
            <span>•</span>
            <Link href="/branches" className="hover:text-white transition-colors">
              Gujarat Branches
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Support
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
