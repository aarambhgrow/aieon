'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  ArrowRight, 
  ChevronDown, 
  ChevronRight,
  Network, 
  Cpu, 
  ShieldCheck, 
  Layers3,
  Phone,
  MapPin,
  Mail,
  Building2,
  Sparkles,
  Award,
  Users,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCompany } from '../../context/CompanyContext';
import BrandLogo from '../common/BrandLogo';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false); // Enterprise selector
  const [activeDropdown, setActiveDropdown] = useState(null); // Desktop nav menu item ('about', 'services', 'branches')
  const [activeFlyout, setActiveFlyout] = useState(null); // Submenu flyout
  const [mobileAccordions, setMobileAccordions] = useState({
    about: false,
    services: false,
    branches: false,
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('');

  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const dropdownRef = useRef(null);
  const navRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const programmaticScrollUntilRef = useRef(0);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setActiveFlyout(null);
    setDropdownOpen(false);
    setActiveHash('');
  }

  const { currentCompanyId, currentCompany, setCompany, allCompanies } = useCompany();

  // Scroll detection for sticky header and section-aware active menu state
  useEffect(() => {
    const getActiveSectionHash = () => {
      if (pathname === '/about') {
        const pillarsEl = document.getElementById('pillars');
        if (pillarsEl) {
          const rect = pillarsEl.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 140) {
            return '#pillars';
          }
        }
        return '';
      }

      if (pathname === '/contact') {
        const enquiryEl = document.getElementById('quick-enquiry');
        if (enquiryEl) {
          const rect = enquiryEl.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 140) {
            return '#quick-enquiry';
          }
        }
        return '';
      }

      return '';
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
      if (Date.now() < programmaticScrollUntilRef.current) return;
      setActiveHash(getActiveSectionHash());
    };

    const handleHashChange = () => {
      const currentHash = window.location.hash;
      setActiveHash(currentHash);
      if (currentHash) {
        const targetEl = document.getElementById(currentHash.slice(1));
        if (targetEl) {
          programmaticScrollUntilRef.current = Date.now() + 800;
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    // Initial sync & delayed scroll for cross-page hash navigation
    const initialHash = window.location.hash;
    let scrollTimer = null;
    if (initialHash) {
      programmaticScrollUntilRef.current = Date.now() + 900;
      scrollTimer = setTimeout(() => {
        setActiveHash(initialHash);
        const targetEl = document.getElementById(initialHash.slice(1));
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      scrollTimer = setTimeout(() => {
        setIsScrolled(window.scrollY > 15);
        setActiveHash(getActiveSectionHash());
      }, 0);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [pathname]);

  // Close company selector on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
        setActiveFlyout(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseEnter = (menuKey) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setActiveDropdown(menuKey);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
      setActiveFlyout(null);
    }, 180);
  };

  const toggleMobileAccordion = (key) => {
    setMobileAccordions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const renderIcon = (id, className = "w-3.5 h-3.5") => {
    switch (id) {
      case 'aims-sales':
        return <Cpu className={className} />;
      case 'aims-corp':
        return <ShieldCheck className={className} />;
      case 'aeon-infra':
        return <Layers3 className={className} />;
      case 'aims-group':
      default:
        return <Network className={className} />;
    }
  };

  const mainGroup = allCompanies.find((c) => c.id === 'aims-group');
  const groupCompanies = allCompanies.filter((c) => c.id !== 'aims-group');

  const isAboutActive = pathname === '/about' && activeHash !== '#pillars';
  const isCsrActive = pathname === '/about' && activeHash === '#pillars';
  const isMakeEnquiryActive = pathname === '/contact' && activeHash === '#quick-enquiry';
  const isContactActive = pathname === '/contact' && activeHash !== '#quick-enquiry';

  const handleSectionLinkClick = (e, targetPath, hash = '') => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setActiveFlyout(null);

    if (pathname === targetPath) {
      e.preventDefault();
      programmaticScrollUntilRef.current = Date.now() + 800;
      setActiveHash(hash);
      const nextUrl = hash ? `${targetPath}${hash}` : targetPath;
      window.history.replaceState(null, '', nextUrl);
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Deccan Diesels styled menu definitions
  const ABOUT_SUBMENU = [
    {
      title: 'Company Profile',
      desc: '38+ Years of Industrial Legacy & Corporate Vision',
      href: '/about#overview',
      icon: Building2,
    },
    {
      title: 'Our Team & Leadership',
      desc: 'Promoters, Board of Directors & Division Heads',
      href: '/about#leadership',
      icon: Users,
    },
    {
      title: 'Milestones & History',
      desc: 'Chronological Heritage & Industrial Evolution',
      href: '/about#milestones',
      icon: History,
    },
    {
      title: 'Core Pillars & Governance',
      desc: 'Reliability, Safety, ESG & Operational Pillars',
      href: '/about#pillars',
      icon: ShieldCheck,
    },
    {
      title: 'Strategic Alliances & Awards',
      desc: 'Komatsu, L&T, ExxonMobil & ISO 9001:2015',
      href: '/about#alliances',
      icon: Award,
    },
  ];

  const SERVICES_MENU = [
    {
      id: 'construction',
      title: 'Heavy Earthmoving & Construction',
      href: '/services#komatsu',
      tag: 'Komatsu & L&T',
      subItems: [
        { label: 'Komatsu Mining Excavators', href: '/services#komatsu' },
        { label: 'L&T Heavy Wheel Loaders & Compactors', href: '/services#lt-equipment' },
        { label: '24/7 Field Maintenance & Spares', href: '/services#service-ecosystem' },
      ],
    },
    {
      id: 'lubricants',
      title: 'Industrial Energy & Fluids',
      href: '/services#exxonmobil',
      tag: 'ExxonMobil',
      subItems: [
        { label: 'Mobil DTE Hydraulic & Synthetic Gear Oils', href: '/services#exxonmobil' },
        { label: 'Mobil Delvac Heavy Commercial Fleet Oils', href: '/services#exxonmobil' },
        { label: 'Mobil ServSM Predictive Oil Diagnostics Lab', href: '/services#exxonmobil' },
      ],
    },
    {
      id: 'aggregate',
      title: 'Aggregate Engineering & Crushing',
      href: '/services#propel-industries',
      tag: 'Propel Industries',
      subItems: [
        { label: 'Propel Jaw, Cone & VSI Crushing Plants', href: '/services#propel-industries' },
        { label: 'High-Capacity Sand Washing & Screening', href: '/services#propel-industries' },
      ],
    },
    {
      id: 'tyres',
      title: 'Off-Highway & OTR Tyres',
      href: '/services#ascenso-tyres',
      tag: 'ASCENSO',
      subItems: [
        { label: 'Severe-Duty Mining & Port Tyres', href: '/services#ascenso-tyres' },
        { label: 'Earthmover & Industrial Applications', href: '/services#ascenso-tyres' },
      ],
    },
    {
      id: 'mobility',
      title: 'Clean Electric Mining Mobility',
      href: '/services#propel-ev',
      tag: 'PROPEL EV',
      subItems: [
        { label: '60-Ton Battery Electric Mining Dumpers', href: '/services#propel-ev' },
        { label: 'Zero-Emission Heavy Haulage Fleet', href: '/services#propel-ev' },
      ],
    },
    {
      id: 'ecosystem',
      title: 'Facility Maintenance & Technical Ecosystem',
      href: '/services#service-ecosystem',
      tag: 'Statewide Fleet Care',
      subItems: [
        { label: 'Central Overhaul Workshop at Sevalia', href: '/services#service-ecosystem' },
        { label: 'Mobile Emergency Diagnostic Vans', href: '/services#service-ecosystem' },
      ],
    },
  ];

  const BRANCHES_MENU = [
    {
      title: 'Gujarat Corporate Network Grid',
      desc: '6 Regional Hubs & Central Overhaul Depot',
      href: '/branches',
      icon: Network,
    },
    {
      title: 'Ahmedabad Corporate HQ & Depot',
      desc: 'Sanathal-Changodar Corridor // NH-47',
      href: '/branches?hub=ahmedabad#facility-console',
      icon: Building2,
    },
    {
      title: 'Vadodara Industrial Corridor Depot',
      desc: 'Central Gujarat Petrochemical Belt',
      href: '/branches?hub=vadodara#facility-console',
      icon: MapPin,
    },
    {
      title: 'Surat Regional Port Depot',
      desc: 'Hazira Deepwater Port Logistics Belt',
      href: '/branches?hub=surat#facility-console',
      icon: MapPin,
    },
    {
      title: 'Rajkot Saurashtra Center',
      desc: 'Shapar-Veraval Ceramic & Mining Hub',
      href: '/branches?hub=rajkot#facility-console',
      icon: MapPin,
    },
    {
      title: 'Bhuj Kutch Mining Support Hub',
      desc: 'Madhapar Highway // Mundra & Kandla',
      href: '/branches?hub=bhuj#facility-console',
      icon: MapPin,
    },
    {
      title: 'Chikhali Operations Center',
      desc: 'South Gujarat Heavy Equipment Workshop',
      href: '/branches?hub=chikhali#facility-console',
      icon: MapPin,
    },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 select-none">
      
      {/* 1. EXECUTIVE TOP UTILITY BAR (Deccan Diesels Style: Network, ISO, Social & Helpline) */}
      <div className="hidden lg:block bg-[#050E17] border-b border-white/10 text-slate-300 py-1.5 px-4 sm:px-6 lg:px-8 text-[11px] font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: Gujarat Network & ISO Credentials */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#F1B030]" />
              <span>Gujarat Network: Ahmedabad HQ • Vadodara • Surat • Rajkot • Bhuj • Chikhali</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400 border-l border-white/10 pl-4">
              <Building2 className="w-3.5 h-3.5 text-[#F1B030]" />
              <span>ISO 9001:2015 Industrial Governance</span>
            </div>
          </div>

          {/* Right: Social Media Icons (Deccan style) + Direct Helpline & Email */}
          <div className="flex items-center gap-4">
            
            {/* Social Icons (matching Deccan Diesels header social group) */}
            <div className="flex items-center gap-2 border-r border-white/10 pr-4">
              <a 
                href="https://www.linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="LinkedIn"
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-[#F1B030] hover:text-[#07131D] text-slate-300 flex items-center justify-center transition-all"
              >
                <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a 
                href="https://www.facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Facebook"
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-[#F1B030] hover:text-[#07131D] text-slate-300 flex items-center justify-center transition-all"
              >
                <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a 
                href="https://www.youtube.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="YouTube"
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-[#F1B030] hover:text-[#07131D] text-slate-300 flex items-center justify-center transition-all"
              >
                <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </a>
            </div>

            <a 
              href={`mailto:${currentCompany.contactEmail}`} 
              className="hidden xl:flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#F1B030]" />
              <span>{currentCompany.contactEmail}</span>
            </a>

            <div className="flex items-center gap-1.5 text-slate-300">
              <Phone className="w-3.5 h-3.5 text-[#F1B030]" />
              <a 
                href={`tel:${currentCompany.contactPhone.replace(/\s+/g, '')}`} 
                className="hover:text-[#F1B030] transition-colors font-bold text-white tracking-wide"
              >
                Helpline: {currentCompany.contactPhone}
              </a>
            </div>

          </div>

        </div>
      </div>

      {/* 2. MAIN NAVBAR WITH DECCAN DIESELS MENU & MULTI-LEVEL FLYOUTS */}
      <div
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-[#07131D]/98 backdrop-blur-md shadow-2xl border-b border-white/10 py-2 sm:py-2.5'
            : 'bg-[#07131D]/90 backdrop-blur-md border-b border-white/10 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">

            {/* Brand Logo */}
            <div className="flex items-center shrink-0">
              <Link
                href="/"
                className="flex items-center focus:outline-none"
                onClick={() => setMobileMenuOpen(false)}
              >
                <BrandLogo />
              </Link>
            </div>

            {/* Desktop Navigation Links (Deccan Diesels Mega-Menu Structure) */}
            <nav 
              ref={navRef}
              className="hidden xl:flex items-center space-x-1 2xl:space-x-2 text-[13px] font-heading font-medium tracking-wider uppercase text-slate-200"
            >
              
              {/* ITEM 1: HOME */}
              <Link
                href="/"
                className={`px-3 py-2 rounded-sm transition-colors duration-200 relative ${
                  pathname === '/' ? 'text-[#F1B030] font-bold' : 'hover:text-[#F1B030]'
                }`}
              >
                Home
                {pathname === '/' && (
                  <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-[#F1B030] rounded-full" />
                )}
              </Link>

              {/* ITEM 2: ABOUT (With Deccan Arrow Dropdown) */}
              <div 
                className="relative"
                onMouseEnter={() => handleMouseEnter('about')}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/about"
                  onClick={(e) => handleSectionLinkClick(e, '/about')}
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-sm transition-colors duration-200 cursor-pointer ${
                    isAboutActive ? 'text-[#F1B030] font-bold' : 'hover:text-[#F1B030]'
                  }`}
                >
                  <span>About</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'about' ? 'rotate-180 text-[#F1B030]' : 'text-slate-400'}`} />
                </Link>

                <AnimatePresence>
                  {activeDropdown === 'about' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 mt-1 w-[310px] bg-[#07131D]/98 border border-white/20 rounded-sm shadow-2xl p-2 z-50 backdrop-blur-2xl"
                    >
                      <div className="px-3 py-1.5 border-b border-white/10 mb-1 text-[9px] font-mono tracking-widest text-[#F1B030] uppercase font-bold flex items-center justify-between">
                        <span>Corporate Heritage</span>
                        <span>38+ Years</span>
                      </div>
                      <div className="space-y-0.5">
                        {ABOUT_SUBMENU.map((item, idx) => (
                            <Link
                              key={idx}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className="group flex items-start gap-2.5 p-2 rounded-sm hover:bg-white/10 transition-all text-left"
                            >
                              <ChevronRight className="w-3.5 h-3.5 text-[#F1B030] shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-1" />
                              <div className="min-w-0">
                                <span className="text-xs font-semibold text-white group-hover:text-[#F1B030] transition-colors block leading-tight">
                                  {item.title}
                                </span>
                                <span className="text-[10px] text-slate-400 font-sans block truncate mt-0.5 font-normal">
                                  {item.desc}
                                </span>
                              </div>
                            </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ITEM 3: SERVICES (Deccan Nested Mega Dropdown with Flyouts) */}
              <div 
                className="relative"
                onMouseEnter={() => handleMouseEnter('services')}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/services"
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-sm transition-colors duration-200 cursor-pointer ${
                    pathname === '/services' ? 'text-[#F1B030] font-bold' : 'hover:text-[#F1B030]'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180 text-[#F1B030]' : 'text-slate-400'}`} />
                </Link>

                <AnimatePresence>
                  {activeDropdown === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 mt-1 w-[340px] bg-[#07131D]/98 border border-white/20 rounded-sm shadow-2xl p-2 z-50 backdrop-blur-2xl"
                    >
                      <div className="px-3 py-1.5 border-b border-white/10 mb-1 text-[9px] font-mono tracking-widest text-[#F1B030] uppercase font-bold flex items-center justify-between">
                        <span>Authorized Engineering Services</span>
                        <span>6 Portfolios</span>
                      </div>

                      <div className="space-y-0.5">
                        {SERVICES_MENU.map((srv) => (
                          <div 
                            key={srv.id}
                            className="relative group/srv"
                            onMouseEnter={() => setActiveFlyout(srv.id)}
                          >
                            <Link
                              href={srv.href}
                              onClick={() => setActiveDropdown(null)}
                              className="flex items-center justify-between p-2 rounded-sm hover:bg-white/10 transition-all text-left"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <ChevronRight className="w-3.5 h-3.5 text-[#F1B030] shrink-0 transition-transform duration-200 group-hover/srv:translate-x-1" />
                                <div className="truncate">
                                  <span className="text-xs font-semibold text-white group-hover/srv:text-[#F1B030] transition-colors block leading-tight">
                                    {srv.title}
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-mono block">
                                    {srv.tag}
                                  </span>
                                </div>
                              </div>
                              <ChevronRight className="w-3 h-3 text-slate-400 group-hover/srv:text-[#F1B030]" />
                            </Link>

                            {/* Flyout Submenu (Deccan mega-sub-menu style) */}
                            {activeFlyout === srv.id && srv.subItems && (
                              <motion.div
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -6 }}
                                transition={{ duration: 0.15 }}
                                className="absolute left-full top-0 ml-1.5 w-[280px] bg-[#0B2545]/98 border border-white/20 rounded-sm shadow-2xl p-2 backdrop-blur-2xl z-50"
                              >
                                <div className="px-2 pb-1.5 border-b border-white/10 mb-1 text-[9px] font-mono tracking-wider text-[#F1B030] uppercase font-bold">
                                  {srv.tag} Lineup
                                </div>
                                <div className="space-y-0.5">
                                  {srv.subItems.map((sub, sIdx) => (
                                    <Link
                                      key={sIdx}
                                      href={sub.href}
                                      onClick={() => {
                                        setActiveDropdown(null);
                                        setActiveFlyout(null);
                                      }}
                                      className="group/sub flex items-center gap-2 p-1.5 rounded-sm hover:bg-white/10 text-[11px] text-slate-200 hover:text-white transition-all font-sans font-medium"
                                    >
                                      <ChevronRight className="w-3 h-3 text-[#F1B030] shrink-0 transition-transform group-hover/sub:translate-x-1" />
                                      <span className="truncate">{sub.label}</span>
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ITEM 4: BRANCHES / NETWORK (Deccan style Address / Network menu) */}
              <div 
                className="relative"
                onMouseEnter={() => handleMouseEnter('branches')}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/branches"
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-sm transition-colors duration-200 cursor-pointer ${
                    pathname === '/branches' ? 'text-[#F1B030] font-bold' : 'hover:text-[#F1B030]'
                  }`}
                >
                  <span>Branches</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'branches' ? 'rotate-180 text-[#F1B030]' : 'text-slate-400'}`} />
                </Link>

                <AnimatePresence>
                  {activeDropdown === 'branches' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 mt-1 w-[320px] bg-[#07131D]/98 border border-white/20 rounded-sm shadow-2xl p-2 z-50 backdrop-blur-2xl"
                    >
                      <div className="px-3 py-1.5 border-b border-white/10 mb-1 text-[9px] font-mono tracking-widest text-[#F1B030] uppercase font-bold flex items-center justify-between">
                        <span>Gujarat Facility Directory</span>
                        <span>7 Hubs</span>
                      </div>
                      <div className="space-y-0.5">
                        {BRANCHES_MENU.map((item, idx) => (
                          <Link
                            key={idx}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className="group flex items-start gap-2.5 p-2 rounded-sm hover:bg-white/10 transition-all text-left"
                          >
                            <ChevronRight className="w-3.5 h-3.5 text-[#F1B030] shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-1" />
                            <div className="min-w-0">
                              <span className="text-xs font-semibold text-white group-hover:text-[#F1B030] transition-colors block leading-tight">
                                {item.title}
                              </span>
                              <span className="text-[10px] text-slate-400 font-sans block truncate mt-0.5 font-normal">
                                {item.desc}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ITEM 5: CSR ACTIVITY (Direct Deccan Diesels item) */}
              <Link
                href="/about#pillars"
                onClick={(e) => handleSectionLinkClick(e, '/about', '#pillars')}
                className={`px-3 py-2 rounded-sm transition-colors duration-200 whitespace-nowrap ${
                  isCsrActive ? 'text-[#F1B030] font-bold' : 'hover:text-[#F1B030]'
                }`}
              >
                CSR Activity
              </Link>

              {/* ITEM 6: MAKE ENQUIRY (Direct Deccan Diesels item) */}
              <Link
                href="/contact#quick-enquiry"
                onClick={(e) => handleSectionLinkClick(e, '/contact', '#quick-enquiry')}
                className={`px-3 py-2 rounded-sm transition-colors duration-200 whitespace-nowrap ${
                  isMakeEnquiryActive ? 'text-[#F1B030] font-bold' : 'hover:text-[#F1B030]'
                }`}
              >
                Make Enquiry
              </Link>

              {/* ITEM 7: CONTACT */}
              <Link
                href="/contact"
                onClick={(e) => handleSectionLinkClick(e, '/contact')}
                className={`px-3 py-2 rounded-sm transition-colors duration-200 ${
                  isContactActive ? 'text-[#F1B030] font-bold' : 'hover:text-[#F1B030]'
                }`}
              >
                Contact
              </Link>

            </nav>

            {/* RIGHT WIDGETS: MASTER ENTERPRISE SELECTOR & CTA BUTTON */}
            <div className="hidden lg:flex items-center gap-3">
              
              {/* MASTER ENTERPRISE SELECTOR (PRESERVED CONTENT) */}
              <div className="relative" ref={dropdownRef}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-gradient-to-r from-white/10 to-white/5 hover:from-white/15 hover:to-white/10 border border-white/20 hover:border-[#F1B030]/60 text-white transition-all shadow-md group cursor-pointer backdrop-blur-md"
                  aria-expanded={dropdownOpen}
                  aria-label="Switch company view across entire website"
                >
                  <div className="w-5 h-5 rounded-sm bg-[#F1B030] text-[#07131D] flex items-center justify-center shrink-0 shadow-sm">
                    {renderIcon(currentCompanyId, "w-3 h-3")}
                  </div>

                  <div className="text-left hidden 2xl:block">
                    <span className="text-[9px] font-mono tracking-wider uppercase text-[#F1B030] block leading-none font-bold">
                      {currentCompany.type}
                    </span>
                    <span className="text-xs font-bold text-white tracking-tight line-clamp-1 max-w-[130px]">
                      {currentCompany.shortName}
                    </span>
                  </div>

                  <div className="text-left 2xl:hidden">
                    <span className="text-xs font-bold text-white tracking-tight">
                      {currentCompany.shortName}
                    </span>
                  </div>

                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-300 group-hover:text-[#F1B030] transition-transform duration-200 shrink-0 ${
                      dropdownOpen ? 'rotate-180 text-[#F1B030]' : ''
                    }`}
                  />
                </motion.button>

                {/* Animated Dropdown Menu for Enterprise Selector */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute right-0 mt-2 w-[320px] bg-[#07131D]/98 border border-white/20 rounded-sm shadow-2xl p-3 z-50 backdrop-blur-2xl"
                    >
                      <div className="px-2.5 py-2 border-b border-white/10 mb-2 rounded-sm bg-white/5">
                        <div className="flex items-center justify-between mb-0.5">
                          <div className="flex items-center gap-1.5 text-[#F1B030]">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span className="text-[9px] font-mono uppercase tracking-widest font-bold">
                              Enterprise Division Gateway
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-slate-400 font-medium">
                            4 Portfolios
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-300 leading-tight">
                          Selecting an entity synchronizes machinery, fluids, and specs statewide.
                        </p>
                      </div>

                      {mainGroup && (
                        <div className="mb-2">
                          <div className="px-2 pb-1 text-[8px] font-mono uppercase tracking-widest text-[#F1B030] font-bold">
                            {"// 00. MAIN GROUP"}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setCompany(mainGroup.id);
                              setDropdownOpen(false);
                            }}
                            className={`w-full text-left p-2 rounded-sm transition-all flex items-start gap-2.5 group cursor-pointer ${
                              currentCompanyId === mainGroup.id
                                ? 'bg-gradient-to-r from-[#1A4A75] to-[#0B2545] border border-[#F1B030]'
                                : 'hover:bg-white/5 border border-transparent'
                            }`}
                          >
                            <div className="w-7 h-7 rounded-sm bg-[#F1B030] text-[#07131D] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                              <Network className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-white group-hover:text-[#F1B030] truncate">
                                  {mainGroup.name}
                                </span>
                                {currentCompanyId === mainGroup.id && (
                                  <span className="text-[9px] font-bold text-[#F1B030] bg-[#07131D] px-1.5 py-0.5 rounded-full border border-[#F1B030]/40">
                                    Active
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-300 truncate mt-0.5 font-light">
                                {mainGroup.badge} • Full Holding Ecosystem
                              </p>
                            </div>
                          </button>
                        </div>
                      )}

                      <div>
                        <div className="px-2 pb-1 text-[8px] font-mono uppercase tracking-widest text-slate-400 font-bold border-t border-white/10 pt-2">
                          {"// SPECIALIZED GROUP COMPANIES"}
                        </div>

                        <div className="space-y-1 mt-1">
                          {groupCompanies.map((comp) => {
                            const isSelected = currentCompanyId === comp.id;
                            return (
                              <button
                                key={comp.id}
                                type="button"
                                onClick={() => {
                                  setCompany(comp.id);
                                  setDropdownOpen(false);
                                }}
                                className={`w-full text-left p-2 rounded-sm transition-all flex items-start gap-2.5 group cursor-pointer ${
                                  isSelected
                                    ? 'bg-gradient-to-r from-[#1A4A75] to-[#0B2545] border border-[#F1B030]'
                                    : 'hover:bg-white/5 border border-transparent'
                                }`}
                              >
                                <div
                                  className={`w-7 h-7 rounded-sm flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                    isSelected
                                      ? 'bg-[#F1B030] text-[#07131D]'
                                      : 'bg-white/10 text-[#F1B030] group-hover:bg-[#F1B030] group-hover:text-[#07131D]'
                                  }`}
                                >
                                  {renderIcon(comp.id, "w-3.5 h-3.5")}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between">
                                    <span
                                      className={`text-xs font-bold truncate ${
                                        isSelected ? 'text-[#F1B030]' : 'text-white group-hover:text-[#F1B030]'
                                      }`}
                                    >
                                      {comp.name}
                                    </span>
                                    {isSelected && (
                                      <span className="text-[9px] font-bold text-[#F1B030] bg-[#07131D] px-1.5 py-0.5 rounded-full border border-[#F1B030]/40">
                                        Active
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[10px] text-slate-300 truncate mt-0.5 font-light">
                                    {comp.badge}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-white/10 text-center">
                        <Link
                          href="/branches#ecosystem"
                          onClick={() => setDropdownOpen(false)}
                          className="text-[10px] text-[#F1B030] hover:underline inline-flex items-center gap-1 font-semibold"
                        >
                          <span>Corporate Governance Architecture</span> 
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Get a Quote Button */}
              <Link
                href="/contact#quick-enquiry"
                onClick={(e) => handleSectionLinkClick(e, '/contact', '#quick-enquiry')}
                className="bg-[#F1B030] hover:bg-[#ffc658] text-[#07131D] px-4 py-2 rounded-sm font-heading font-bold text-xs tracking-wider uppercase shadow-md transition-all duration-200 inline-flex items-center gap-1.5 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="xl:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white hover:text-[#F1B030] p-2 transition-colors rounded-sm bg-white/5 border border-white/10"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* 3. MOBILE RESPONSIVE DRAWER (Full Deccan Diesels Multi-Level Accordions) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden bg-[#07131D]/98 backdrop-blur-2xl border-t border-white/10 px-4 sm:px-6 pt-4 pb-6 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            
            {/* Mobile Company Switcher */}
            <div className="bg-[#0B2B43] border border-white/15 rounded-sm p-3 mb-4 shadow-inner">
              <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F1B030] font-bold">
                  Select Enterprise Division
                </span>
                <span className="text-[9px] text-slate-400">
                  Adapts Entire Site
                </span>
              </div>

              <div className="grid grid-cols-1 gap-1">
                {allCompanies.map((comp) => {
                  const isSelected = currentCompanyId === comp.id;
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => {
                        setCompany(comp.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`text-left p-2 rounded-sm transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#1A4A75] border border-[#F1B030] text-white shadow-sm'
                          : 'bg-white/5 hover:bg-white/10 text-slate-200 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`w-6 h-6 rounded-sm flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-[#F1B030] text-[#07131D]' : 'bg-white/10 text-[#F1B030]'
                          }`}
                        >
                          {renderIcon(comp.id, "w-3 h-3")}
                        </div>
                        <div className="truncate">
                          <span className="text-[8px] font-mono uppercase tracking-wider block text-slate-400">
                            {comp.tag}
                          </span>
                          <span className="text-xs font-bold truncate block">
                            {comp.name}
                          </span>
                        </div>
                      </div>

                      {isSelected && (
                        <span className="text-[9px] font-bold text-[#F1B030] shrink-0 pl-2">
                          ✓ Active
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Menu Accordion Items (Deccan Diesels Style) */}
            <div className="space-y-1 border-b border-white/10 pb-4 mb-4 font-heading text-sm uppercase tracking-wider">
              
              {/* Home */}
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2.5 px-3 rounded-sm font-semibold transition-colors ${
                  pathname === '/' ? 'bg-white/10 text-[#F1B030]' : 'text-slate-200 hover:text-[#F1B030]'
                }`}
              >
                Home
              </Link>

              {/* About Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileAccordion('about')}
                  className="w-full flex items-center justify-between py-2.5 px-3 rounded-sm text-slate-200 hover:text-[#F1B030] font-semibold text-left"
                >
                  <span>About</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileAccordions.about ? 'rotate-180 text-[#F1B030]' : 'text-slate-400'}`} />
                </button>
                {mobileAccordions.about && (
                  <div className="pl-5 pr-2 py-1 space-y-1 bg-white/5 rounded-sm mt-1">
                    {ABOUT_SUBMENU.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 py-2 px-2 text-xs text-slate-300 hover:text-[#F1B030] transition-colors font-sans capitalize"
                      >
                        <ChevronRight className="w-3 h-3 text-[#F1B030]" />
                        <span>{item.title}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Services Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileAccordion('services')}
                  className="w-full flex items-center justify-between py-2.5 px-3 rounded-sm text-slate-200 hover:text-[#F1B030] font-semibold text-left"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileAccordions.services ? 'rotate-180 text-[#F1B030]' : 'text-slate-400'}`} />
                </button>
                {mobileAccordions.services && (
                  <div className="pl-5 pr-2 py-1 space-y-1 bg-white/5 rounded-sm mt-1">
                    {SERVICES_MENU.map((srv) => (
                      <div key={srv.id} className="py-1">
                        <Link
                          href={srv.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-1.5 px-2 text-xs font-bold text-white hover:text-[#F1B030] transition-colors font-sans"
                        >
                          <span className="flex items-center gap-1.5">
                            <ChevronRight className="w-3 h-3 text-[#F1B030]" />
                            {srv.title}
                          </span>
                          <span className="text-[9px] text-[#F1B030] font-mono">{srv.tag}</span>
                        </Link>
                        {srv.subItems && (
                          <div className="pl-6 space-y-1 mt-0.5">
                            {srv.subItems.map((sub, sIdx) => (
                              <Link
                                key={sIdx}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-1 text-[11px] text-slate-400 hover:text-white transition-colors font-sans capitalize"
                              >
                                • {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Branches Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileAccordion('branches')}
                  className="w-full flex items-center justify-between py-2.5 px-3 rounded-sm text-slate-200 hover:text-[#F1B030] font-semibold text-left"
                >
                  <span>Branches &amp; Network</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileAccordions.branches ? 'rotate-180 text-[#F1B030]' : 'text-slate-400'}`} />
                </button>
                {mobileAccordions.branches && (
                  <div className="pl-5 pr-2 py-1 space-y-1 bg-white/5 rounded-sm mt-1">
                    {BRANCHES_MENU.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 py-2 px-2 text-xs text-slate-300 hover:text-[#F1B030] transition-colors font-sans capitalize"
                      >
                        <ChevronRight className="w-3 h-3 text-[#F1B030]" />
                        <span>{item.title}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* CSR Activity */}
              <Link
                href="/about#pillars"
                onClick={(e) => handleSectionLinkClick(e, '/about', '#pillars')}
                className={`block py-2.5 px-3 rounded-sm font-semibold transition-colors ${
                  isCsrActive ? 'bg-white/10 text-[#F1B030]' : 'text-slate-200 hover:text-[#F1B030]'
                }`}
              >
                CSR Activity
              </Link>

              {/* Make Enquiry */}
              <Link
                href="/contact#quick-enquiry"
                onClick={(e) => handleSectionLinkClick(e, '/contact', '#quick-enquiry')}
                className={`block py-2.5 px-3 rounded-sm font-semibold transition-colors ${
                  isMakeEnquiryActive ? 'bg-white/10 text-[#F1B030]' : 'text-slate-200 hover:text-[#F1B030]'
                }`}
              >
                Make Enquiry
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                onClick={(e) => handleSectionLinkClick(e, '/contact')}
                className={`block py-2.5 px-3 rounded-sm font-semibold transition-colors ${
                  isContactActive ? 'bg-white/10 text-[#F1B030]' : 'text-slate-200 hover:text-[#F1B030]'
                }`}
              >
                Contact
              </Link>

            </div>

            {/* Mobile Actions: Quote & Phone Helpline */}
            <div className="space-y-2">
              <Link
                href="/contact#quick-enquiry"
                onClick={(e) => handleSectionLinkClick(e, '/contact', '#quick-enquiry')}
                className="w-full bg-[#F1B030] hover:bg-[#DFA01F] text-[#07131D] py-3 rounded-sm font-bold text-xs tracking-wider uppercase shadow-md flex items-center justify-center gap-2 transition-all font-heading"
              >
                <span>Request a Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={`tel:${currentCompany.contactPhone.replace(/\s+/g, '')}`}
                className="w-full bg-white/10 hover:bg-white/15 text-white py-2.5 rounded-sm font-semibold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-[#F1B030]" />
                <span>Direct Support: {currentCompany.contactPhone}</span>
              </a>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
