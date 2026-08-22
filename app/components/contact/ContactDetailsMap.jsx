'use client';

import { Building2, Phone, Mail, MessageSquare, MapPin } from 'lucide-react';

export default function ContactDetailsMap() {
  return (
    <section id="map" className="py-24 lg:py-32 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Details Card */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-md p-8 sm:p-10 shadow-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F2D4A] text-[#F1B030] text-[10px] font-bold tracking-widest uppercase mb-6 shadow-sm">
              <Building2 className="w-3.5 h-3.5" />
              Head Office Details
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F2D4A] mb-6">
              AIMS Sales & Services
            </h3>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-md bg-white border border-slate-200 text-[#1A4A75] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <MapPin className="w-4 h-4 text-[#F1B030]" />
                </div>
                <div className="text-slate-700 font-medium leading-relaxed">
                  <p className="font-bold text-[#0F2D4A]">A/7, Ratna Business Hub,</p>
                  <p>Opp. BP Petrol Pump,</p>
                  <p>Sanathal Changodar Road, Navapura,</p>
                  <p>Ahmedabad – 382210, Gujarat</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-md bg-white border border-slate-200 text-[#1A4A75] flex items-center justify-center shrink-0 shadow-xs">
                  <Phone className="w-4 h-4 text-[#F1B030]" />
                </div>
                <span className="font-mono text-slate-600 font-bold">[Client to provide]</span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-md bg-white border border-slate-200 text-[#1A4A75] flex items-center justify-center shrink-0 shadow-xs">
                  <Mail className="w-4 h-4 text-[#F1B030]" />
                </div>
                <span className="font-mono text-slate-600 font-bold">[Client to provide]</span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-md bg-white border border-slate-200 text-[#1A4A75] flex items-center justify-center shrink-0 shadow-xs">
                  <MessageSquare className="w-4 h-4 text-[#F1B030]" />
                </div>
                <span className="font-mono text-slate-600 font-bold">[Client to provide]</span>
              </div>
            </div>
          </div>

          {/* Large Google Map Simulation / Embed */}
          <div className="lg:col-span-7 h-[420px] sm:h-[500px] rounded-md overflow-hidden shadow-2xl border border-slate-200 relative bg-slate-900">
            <iframe 
              title="AIMS Head Office Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.3168533845!2d72.433!3d23.015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAwJzU0LjAiTiA3MsKwMjYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
              className="w-full h-full border-0 grayscale contrast-125 opacity-90"
              allowFullScreen="" 
              loading="lazy"
            />
          </div>

        </div>

      </div>
    </section>
  );
}