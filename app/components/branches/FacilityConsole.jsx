'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  PhoneCall,
  Clock,
  Check,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';

const SIX_FACILITIES = [
  {
    id: 'ahmedabad',
    num: '01',
    city: 'Ahmedabad',
    hubCode: 'HUB 01',
    role: 'Corporate Headquarters & Central Spares Depot',
    corridor: 'Sanathal-Changodar Industrial Corridor // NH-47',
    badge: 'CORPORATE HQ',
    isPrimary: true,
    address: 'A/7, Ratna Business Hub, Opp. BP Petrol Pump, Sanathal Changodar Road, Navapura, Ahmedabad, Gujarat - 382210',
    phone: '+91 99134 78044',
    landline: '+91 (079) 2345 6789',
    sla: '< 2h Immediate Central Dispatch',
    districts: 'Ahmedabad, Gandhinagar, North Gujarat Corridor',
    fleets: ['Komatsu Mining Excavators', 'L&T Construction Fleet', 'Central Spares Warehouse'],
    image: '/images/ahmd.jpg',
    mapsUrl: 'https://maps.google.com/?q=Ratna+Business+Hub+Sanathal+Ahmedabad',
  },
  {
    id: 'vadodara',
    num: '02',
    city: 'Vadodara',
    hubCode: 'HUB 02',
    role: 'Central Gujarat Industrial & Lubricants Depot',
    corridor: 'Golden Corridor Petrochemical Belt // NH-48',
    badge: 'REGIONAL DEPOT',
    isPrimary: false,
    address: 'Plot No. 24, GIDC Industrial Estate, Makarpura, Vadodara, Gujarat - 390010',
    phone: '+91 99134 78044',
    landline: '+91 (0265) 2345 6790',
    sla: '< 2h Petrochemical Belt SLA',
    districts: 'Vadodara, Anand, Kheda, Bharuch North',
    fleets: ['ExxonMobil Bulk Fluids', 'Mobil Delvac Fleet Oils', 'Hydraulic Service Vans'],
    image: '/images/vadodara.jpg',
    mapsUrl: 'https://maps.google.com/?q=Makarpura+GIDC+Vadodara',
  },
  {
    id: 'surat',
    num: '03',
    city: 'Surat',
    hubCode: 'HUB 03',
    role: 'South Gujarat & Hazira Deepwater Port Hub',
    corridor: 'Hazira Heavy Industrial Belt // NH-53',
    badge: 'PORT REGIONAL HUB',
    isPrimary: false,
    address: 'Hazira Industrial Corridor, Ichhapore Gate, Surat, Gujarat - 394510',
    phone: '+91 99134 78044',
    landline: '+91 (0261) 2345 6791',
    sla: '< 3h South Gujarat Corridor',
    districts: 'Surat, Navsari North, Tapi, Hazira Port',
    fleets: ['L&T Wheel Loaders', 'Komatsu Excavators', 'Port Heavy Logistics'],
    image: '/images/surat.jpg',
    mapsUrl: 'https://maps.google.com/?q=Hazira+Surat+Gujarat',
  },
  {
    id: 'rajkot',
    num: '04',
    city: 'Rajkot',
    hubCode: 'HUB 04',
    role: 'Saurashtra Regional Facility & Ceramic Mining Center',
    corridor: 'Shapar-Veraval Ceramic & Mining Belt // NH-27',
    badge: 'REGIONAL DEPOT',
    isPrimary: false,
    address: 'Shapar-Veraval Industrial Area, National Highway 27, Rajkot, Gujarat - 360024',
    phone: '+91 99134 78044',
    landline: '+91 (0281) 2345 6793',
    sla: '< 3h Saurashtra Response',
    districts: 'Rajkot, Morbi, Jamnagar, Junagadh, Amreli',
    fleets: ['ASCENSO OTR Tyres', 'Mining Excavators', 'Propel Rock Breakers'],
    image: '/images/rajkot.jpg',
    mapsUrl: 'https://maps.google.com/?q=Shapar+Veraval+Rajkot',
  },
  {
    id: 'bhuj',
    num: '05',
    city: 'Bhuj',
    hubCode: 'HUB 05',
    role: 'Kutch Extreme-Duty Mining Support Depot',
    corridor: 'Madhapar Corridor // Mundra & Kandla Port Highway',
    badge: 'MINING & PORT HUB',
    isPrimary: false,
    address: 'Madhapar Highway Junction, Near Airport Ring Road, Bhuj, Kutch, Gujarat - 370020',
    phone: '+91 99134 78044',
    landline: '+91 (02832) 2345 6794',
    sla: '< 4h Mining Pit SLA',
    districts: 'Kutch District, Mundra Port, Gandhidham, Anjar',
    fleets: ['PROPEL EV 60T Dumpers', 'PC300/PC450 Heavy Mining', 'Bauxite Filtration'],
    image: '/images/bhuj.jpg',
    mapsUrl: 'https://maps.google.com/?q=Madhapar+Bhuj+Kutch',
  },
  {
    id: 'chikhali',
    num: '06',
    city: 'Chikhali',
    hubCode: 'HUB 06',
    role: 'South Gujarat Heavy Equipment & Rapid Overhaul Station',
    corridor: 'Mumbai-Ahmedabad Economic Corridor // NH-48',
    badge: 'HIGHWAY SERVICE HUB',
    isPrimary: false,
    address: 'National Highway 48, Near Bilimora Junction, Chikhali, Navsari District, Gujarat - 396521',
    phone: '+91 99134 78044',
    landline: '+91 (02634) 2345 6792',
    sla: '< 2h Highway Rapid Response',
    districts: 'Navsari, Valsad, Vapi Industrial Belt, Daman & Silvassa',
    fleets: ['24/7 Mobile Service Vans', 'Quarry Plant Rebuilds', 'Emergency Spares Depot'],
    image: '/images/chikhali.jpg',
    mapsUrl: 'https://maps.google.com/?q=Chikhali+Gujarat',
  },
];

export default function FacilityConsole() {
  const searchParams = useSearchParams();
  const hubParam = searchParams.get('hub');
  const [prevHubParam, setPrevHubParam] = useState(hubParam);
  const [activeFacility, setActiveFacility] = useState(
    () => SIX_FACILITIES.find((f) => f.id === hubParam) || SIX_FACILITIES[0]
  );
  const [copied, setCopied] = useState(false);

  if (hubParam !== prevHubParam) {
    setPrevHubParam(hubParam);
    const matched = SIX_FACILITIES.find((f) => f.id === hubParam);
    if (matched) {
      setActiveFacility(matched);
    }
  }

  const handleCopy = (address) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section id="facility-console" className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200 scroll-mt-28">
      <div id="directory-section" className="scroll-mt-28" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-3 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] animate-pulse" />
              <span>REGIONAL INFRASTRUCTURE DIRECTORY</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-tight text-[#07131D]">
              Select &amp; Inspect <span className="text-[#D97706]">Regional Hubs</span>
            </h2>
          </div>

          <p className="text-slate-600 text-xs sm:text-sm font-normal max-w-md md:text-right">
            Select any hub for verified address coordinates, direct engineer helplines, and supported fleets.
          </p>
        </div>

        {/* 6-Hub Interactive Tab Switcher Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          {SIX_FACILITIES.map((hub) => {
            const isSelected = activeFacility.id === hub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => setActiveFacility(hub)}
                className={`py-3 px-5 rounded-md text-xs font-heading font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-[#07131D] text-[#F1B030] border-[#07131D] shadow-md ring-2 ring-[#F1B030]/40'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <span className={`font-mono text-[10px] ${isSelected ? 'text-[#F1B030]' : 'text-slate-400'}`}>
                  {hub.num}
                </span>
                <span>{hub.city}</span>
                {isSelected && <ArrowUpRight className="w-3.5 h-3.5 text-[#F1B030]" />}
              </button>
            );
          })}
        </div>

        {/* Active Facility Inspector Console (Master 2-Column Showcase) */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-md overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left Column: Authentic Photography & Visual Badges */}
            <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] bg-slate-900 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFacility.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="relative w-full h-full min-h-[300px] sm:min-h-[380px]"
                >
                  <Image
                    src={activeFacility.image}
                    alt={`${activeFacility.city} Regional Hub`}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Ambient Shadow Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07131D]/90 via-[#07131D]/35 to-transparent pointer-events-none" />

              {/* Floating Status Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="px-3 py-1 rounded-full bg-[#07131D]/90 backdrop-blur-md text-[#F1B030] text-[10px] font-mono font-bold tracking-widest uppercase border border-white/15">
                  {`${activeFacility.hubCode} // ${activeFacility.city.toUpperCase()}`}
                </span>

                <span className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-md ${
                  activeFacility.isPrimary
                    ? 'bg-[#D97706] text-white shadow-md'
                    : 'bg-white/90 text-slate-900'
                }`}>
                  {activeFacility.badge}
                </span>
              </div>

              {/* Location Tag Over Image */}
              <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                <span className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-tight block">
                  {activeFacility.city} Facility
                </span>
                <span className="text-xs font-mono text-[#F1B030] block mt-0.5">
                  {activeFacility.corridor}
                </span>
              </div>
            </div>

            {/* Right Column: Complete Specifications & Actions */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5 bg-white">
              
              <div>
                {/* Title & Role */}
                <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                  <h3 className="text-xl sm:text-2xl font-heading font-bold uppercase tracking-tight text-[#07131D]">
                    {activeFacility.city} Operations Hub
                  </h3>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono font-bold">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{activeFacility.sla}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-[#0B2545] mb-4">
                  {activeFacility.role}
                </p>

                {/* Verified Physical Address Box */}
                <div className="bg-slate-50 border border-slate-200 rounded-md p-3.5 mb-3">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-slate-400 font-bold mb-1">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>Physical Address</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(activeFacility.address)}
                      className="text-[#D97706] hover:text-[#b45309] inline-flex items-center gap-1 cursor-pointer transition-colors font-semibold"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-600">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    {activeFacility.address}
                  </p>
                </div>

                {/* Key Fleets & District Coverage */}
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block mb-0.5">
                      Districts:
                    </span>
                    <span className="text-slate-700 font-medium font-sans">
                      {activeFacility.districts}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block mb-1">
                      Key Equipment &amp; Depots:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeFacility.fleets.map((fleet, fIdx) => (
                        <span
                          key={fIdx}
                          className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 text-[11px] font-medium border border-slate-200"
                        >
                          {fleet}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs">
                  <div>
                    <span className="text-[9px] font-mono uppercase text-slate-400 font-bold block">
                      Direct Helpline
                    </span>
                    <a
                      href={`tel:${activeFacility.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-bold text-[#0B2545] hover:text-[#D97706] transition-colors"
                    >
                      {activeFacility.phone}
                    </a>
                  </div>

                  <div className="hidden sm:block border-l border-slate-200 pl-4">
                    <span className="text-[9px] font-mono uppercase text-slate-400 font-bold block">
                      Landline Desk
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      {activeFacility.landline}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${activeFacility.phone.replace(/\s+/g, '')}`}
                    className="bg-[#0B2545] hover:bg-[#1A4A75] text-white px-4 py-2.5 rounded-md text-xs font-heading font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#F1B030]" />
                    <span>Call Desk</span>
                  </a>

                  <a
                    href={activeFacility.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-4 py-2.5 rounded-md text-xs font-heading font-bold uppercase tracking-wider transition-all flex items-center gap-1.5"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  </a>

                  <Link
                    href="/contact#quick-enquiry"
                    className="bg-[#F1B030] hover:bg-[#ffc658] text-[#07131D] px-4 py-2.5 rounded-md text-xs font-heading font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
