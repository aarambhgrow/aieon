'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  Compass,
  ChevronRight,
} from 'lucide-react';

const DIRECTORY_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Branches', href: '/branches' },
  { name: 'Contact Us', href: '/contact' },
];

const SERVICES_LIST = [
  {
    title: 'L&T Construction Equipment',
    desc: 'Sales, Service & Spare Parts',
  },
  {
    title: 'Komatsu Equipment',
    desc: 'Sales, Service & Spare Parts',
  },
  {
    title: 'Propel Industries',
    desc: 'Sales, Service & Spare Parts',
  },
  {
    title: 'ExxonMobil Lubricants',
    desc: 'Sales & Service',
  },
  {
    title: 'ASCENSO Tyres',
    desc: 'Sales & Service',
  },
  {
    title: 'PROPEL EV',
    desc: 'Sales',
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#07131D] text-slate-300 relative overflow-hidden w-full selection:bg-[#F1B030] selection:text-[#07131D] border-t border-slate-800/80">

      {/* Background Decorative Elements */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-64 sm:h-72 bg-cover bg-center bg-no-repeat pointer-events-none opacity-10 mix-blend-luminosity"
        style={{ backgroundImage: "url('/images/f-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#F1B030_1px,transparent_1px)] [background-size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/4 w-56 sm:w-72 h-56 sm:h-72 bg-[#1A4A75]/15 rounded-full blur-[100px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-56 sm:w-72 h-56 sm:h-72 bg-[#F1B030]/10 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-[1500px] mx-auto relative z-10 pt-12 sm:pt-14 pb-8">

        {/* Main Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 pb-8 sm:pb-10 border-b border-slate-800/80">

          {/* Brand Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-4 bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/10 p-5 sm:p-6 rounded-md flex flex-col justify-between space-y-4 shadow-xl backdrop-blur-md"
          >
            <div className="space-y-3">
              <Link href="/" className="inline-block focus:outline-hidden focus:ring-2 focus:ring-[#F1B030] rounded-md">
                <Image
                  src="/images/white-logo.png"
                  alt="AEON Infra Solutions Logo"
                  width={150}
                  height={45}
                  priority
                  className="w-[130px] sm:w-[140px] h-[38px] sm:h-[40px] object-contain object-left"
                />
              </Link>

              <p className="text-xs text-slate-400 font-normal leading-relaxed">
                Construction equipment, industrial solutions, lubricants,
                tyres, and electric mobility products supported by professional
                sales and service.
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#F1B030]" aria-hidden="true" />
                GUJARAT, INDIA
              </span>

              <span className="text-[#F1B030] font-bold">
                AEON INFRA
              </span>
            </div>
          </motion.div>

          {/* Quick Directory */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-3 bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/10 p-5 sm:p-6 rounded-md space-y-3 sm:space-y-4 shadow-xl backdrop-blur-md"
          >
            <h4 className="text-xs font-mono tracking-[0.2em] uppercase font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" aria-hidden="true" />
              Directory
            </h4>

            <nav aria-label="Footer Directory Navigation">
              <ul className="space-y-1.5 sm:space-y-2 text-xs font-medium">
                {DIRECTORY_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-300 hover:text-[#F1B030] transition-colors flex items-center justify-between group py-1.5 sm:py-1 px-2 rounded-md hover:bg-white/5 focus:outline-hidden focus:ring-1 focus:ring-[#F1B030]"
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-[#F1B030] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Products & Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/10 p-5 sm:p-6 rounded-md space-y-3 sm:space-y-4 shadow-xl backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono tracking-[0.2em] uppercase font-bold text-white flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" aria-hidden="true" />
                Products &amp; Services
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SERVICES_LIST.map((item, idx) => (
                <Link
                  key={idx}
                  href="/services"
                  className="bg-white/[0.03] border border-white/5 p-2.5 rounded-md hover:border-[#F1B030]/40 transition-all group block focus:outline-hidden focus:ring-1 focus:ring-[#F1B030]"
                >
                  <p className="text-xs font-bold text-white group-hover:text-[#F1B030] transition-colors flex items-center justify-between">
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#F1B030]" aria-hidden="true" />
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>

            {/* Head Office Info */}
            <div className="pt-2.5 border-t border-white/10 flex items-start gap-2 text-[11px] text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#F1B030] shrink-0 mt-0.5" aria-hidden="true" />
              <address className="not-italic">
                <strong className="text-white">Head Office: </strong>
                A/7, Ratna Business Hub, Opp. BP Petrol Pump,
                Sanathal Changodar Road, Navapura, Ahmedabad – 382210,
                Gujarat
              </address>
            </div>
          </motion.div>

        </div>

        {/* Bottom Legal & Security Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 font-medium gap-4"
        >
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-5 text-center">
            <p>
              © {new Date().getFullYear()} AEON Infra Solutions. All Rights Reserved.
            </p>

            <div className="hidden sm:flex items-center space-x-3 text-slate-500">
              <span aria-hidden="true">•</span>
              <Link href="/privacy" className="hover:text-white transition-colors text-[11px]">
                Privacy Policy
              </Link>
              <span aria-hidden="true">•</span>
              <Link href="/terms" className="hover:text-white transition-colors text-[11px]">
                Terms of Service
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-center">
            <div className="flex items-center gap-1.5 text-emerald-400 bg-emerald-950/50 border border-emerald-800/40 px-2.5 py-1 rounded-md text-[10px] font-mono">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>SECURE PROTOCOL</span>
            </div>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}