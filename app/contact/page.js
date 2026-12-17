'use client';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/contact/Hero';
import ContactChannels from '../components/contact/ContactChannels';
import QuickEnquiry from '../components/contact/QuickEnquiry';
import EnquiryExpectations from '../components/contact/EnquiryExpectations';

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans">
      <Header />

      <main className="min-h-screen">
        {/* 01: Panoramic Contact Hero with Live SLA Telemetry */}
        <Hero />

        {/* 02: Priority Direct Communication Channels */}
        <ContactChannels />

        {/* 03: Executive Division Consultation & Technical Specification Request */}
        <QuickEnquiry />

        {/* 04: 4-Stage Operational SLA & Rapid Response Workflow */}
        <EnquiryExpectations />
      </main>

      <Footer />
    </div>
  );
}
