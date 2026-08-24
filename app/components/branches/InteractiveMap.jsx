'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Building2, Radio, Compass, ArrowUpRight } from 'lucide-react';

const LOCATIONS = [
  { 
    id: 'ahmedabad', 
    name: 'Ahmedabad', 
    type: 'Head Office', 
    desc: 'Main corporate operations and regional hub.', 
    x: '45%', 
    y: '48%',
    bgImage: '/images/ahmd.jpg',
    fallbackImg: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Sabarmati_Riverfront_Ahmedabad.jpg/1200px-Sabarmati_Riverfront_Ahmedabad.jpg'
  },
  { 
    id: 'vadodara', 
    name: 'Vadodara', 
    type: 'Branch Office', 
    desc: 'Strategic industrial service and sales center.', 
    x: '58%', 
    y: '60%',
    bgImage: '/images/vadodara.jpg',
    fallbackImg: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Laxmi_Vilas_Palace_Vadodara_03.jpg/1200px-Laxmi_Vilas_Palace_Vadodara_03.jpg'
  },
  { 
    id: 'surat', 
    name: 'Surat', 
    type: 'Branch Office', 
    desc: 'Supporting construction and industrial sectors.', 
    x: '52%', 
    y: '78%',
    bgImage: '/images/surat.jpg',
    fallbackImg: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Surat_Castle_2016.jpg/1200px-Surat_Castle_2016.jpg'
  },
  { 
    id: 'chikhali', 
    name: 'Chikhali', 
    type: 'Branch Office', 
    desc: 'Regional field support and client assistance.', 
    x: '47%', 
    y: '85%',
    bgImage: '/images/chikhali.jpg',
    fallbackImg: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Gujarat_Landscape.jpg/1200px-Gujarat_Landscape.jpg'
  },
  { 
    id: 'rajkot', 
    name: 'Rajkot', 
    type: 'Branch Office', 
    desc: 'Heavy equipment distribution and customer care.', 
    x: '25%', 
    y: '42%',
    bgImage: '/images/rajkot.jpg',
    fallbackImg: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Kaba_Gandhi_No_Delo%2C_Rajkot.jpg/1200px-Kaba_Gandhi_No_Delo%2C_Rajkot.jpg'
  },
  { 
    id: 'bhuj', 
    name: 'Bhuj', 
    type: 'Branch Office', 
    desc: 'North-western operations and project logistics.', 
    x: '20%', 
    y: '20%',
    bgImage: '/images/bhuj.jpg',
    fallbackImg: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Aina_Mahal_Bhuj.jpg/1200px-Aina_Mahal_Bhuj.jpg'
  },
];

export default function InteractiveMap() {
  const [selectedLoc, setSelectedLoc] = useState(LOCATIONS[0]);
  const [imgSrc, setImgSrc] = useState(LOCATIONS[0].bgImage);

  // Update image source when location changes
  const handleLocationChange = (loc) => {
    setSelectedLoc(loc);
    setImgSrc(loc.bgImage);
  };

  return (
    <section className="py-16 lg:py-16 bg-white ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
            <span className="text-[#1A4A75] text-[10px] font-bold tracking-widest uppercase">
              Geographical Spread
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A4A75] tracking-tight">
            Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">We Are</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: High-Tech Network Map Board */}
          <div className="lg:col-span-7 bg-slate-950 rounded-md p-6 sm:p-10 relative min-h-[380px] sm:min-h-[460px] flex items-center justify-center border border-slate-800 shadow-xl overflow-hidden">
            
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none" />
            
            <div className="absolute w-96 h-96 rounded-full border border-slate-800/40 pointer-events-none flex items-center justify-center">
              <div className="w-64 h-64 rounded-full border border-dashed border-slate-700/30 animate-spin-slow" />
            </div>

            <div className="absolute w-72 h-72 bg-[#1A4A75]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-[#F1B030]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Live Status Badge */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md">
              <Radio className="w-3.5 h-3.5 text-[#F1B030] animate-pulse" />
              <span className="text-[10px] font-mono text-slate-300 font-bold uppercase tracking-wider">
                NODE // {selectedLoc.name.toUpperCase()} ACTIVE
              </span>
            </div>

            <div className="absolute top-4 right-4 z-10 text-slate-600">
              <Compass className="w-5 h-5 animate-pulse text-[#F1B030]/60" />
            </div>

            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 stroke-[#F1B030]" strokeWidth="1" strokeDasharray="4 4">
              <line x1="45%" y1="48%" x2="58%" y2="60%" />
              <line x1="45%" y1="48%" x2="25%" y2="42%" />
              <line x1="45%" y1="48%" x2="20%" y2="20%" />
              <line x1="58%" y1="60%" x2="52%" y2="78%" />
              <line x1="52%" y1="78%" x2="47%" y2="85%" />
            </svg>

            {/* Interactive Pins */}
            <div className="absolute inset-0 w-full h-full">
              {LOCATIONS.map((loc) => {
                const isSelected = selectedLoc.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => handleLocationChange(loc)}
                    style={{ top: loc.y, left: loc.x }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-20"
                  >
                    <div className={`relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full transition-all duration-300 ${
                      isSelected 
                        ? 'bg-[#F1B030] scale-125 shadow-lg shadow-[#F1B030]/50 ring-4 ring-[#F1B030]/30' 
                        : 'bg-white/20 hover:bg-white/40 backdrop-blur-md'
                    }`}>
                      <MapPin className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isSelected ? 'text-[#0F2D4A]' : 'text-white'}`} />
                      
                      {isSelected && (
                        <span className="absolute -inset-2 rounded-full border border-[#F1B030] animate-ping opacity-75 pointer-events-none" />
                      )}
                    </div>

                    <span className={`absolute top-full left-1/2 -translate-x-1/2 mt-1.5 px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-bold tracking-wider whitespace-nowrap transition-all duration-300 ${
                      isSelected 
                        ? 'bg-[#F1B030] text-[#0F2D4A] shadow-md scale-105' 
                        : 'bg-slate-900 text-slate-300 border border-slate-800 group-hover:border-slate-700'
                    }`}>
                      {loc.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="absolute bottom-4 right-4 z-10 hidden sm:block">
              <span className="text-[10px] font-mono text-slate-500 font-bold">
                LAT: 22.2587° N | LONG: 71.1924° E
              </span>
            </div>
          </div>

          {/* Right Side: Split Info Card with Visible Landmark Image */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="bg-slate-900 border border-slate-800 rounded-md overflow-hidden shadow-xl flex-1 flex flex-col">
              
              {/* Visible Image Header Area */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={selectedLoc.id}
                    src={imgSrc} 
                    alt={selectedLoc.name}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    onError={() => {
                      if (imgSrc !== selectedLoc.fallbackImg) {
                        setImgSrc(selectedLoc.fallbackImg);
                      }
                    }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-black/30 pointer-events-none" />
                
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md border border-slate-700 text-[#F1B030] text-[10px] font-mono font-bold tracking-widest uppercase">
                    NODE_ID: {selectedLoc.id.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Card Text Content Area */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between text-white">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A4A75]/60 border border-[#1A4A75] text-[#F1B030] text-[10px] font-bold tracking-widest uppercase mb-3">
                    <Building2 className="w-3.5 h-3.5" />
                    {selectedLoc.type}
                  </div>

                  <h3 className="text-2xl font-extrabold text-white mb-2">
                    {selectedLoc.name}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                    {selectedLoc.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-slate-400">// REGIONAL OFFICE</span>
                  <span className="text-xs font-bold text-[#F1B030] flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5" /> Gujarat Grid
                  </span>
                </div>
              </div>

            </div>

            {/* Quick-Select Strip below Card: Grid on Mobile (No Scroll), Original Flex Scroll on Web */}
            <div className="mt-4 grid grid-cols-3 sm:flex sm:items-center gap-1.5 sm:overflow-x-auto sm:pb-2 scrollbar-none">
              {LOCATIONS.map((loc) => {
                const isSelected = selectedLoc.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => handleLocationChange(loc)}
                    className={`w-full sm:w-auto px-2.5 sm:px-3 py-1.5 rounded-md text-[10px] sm:text-[11px] font-bold tracking-tight transition-all flex items-center justify-center sm:justify-start gap-1 sm:shrink-0 ${
                      isSelected 
                        ? 'bg-[#0F2D4A] text-[#F1B030] shadow-sm ring-1 ring-[#F1B030]/50' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <span className="truncate sm:whitespace-nowrap">{loc.name}</span>
                    {isSelected && <ArrowUpRight className="w-3 h-3 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}