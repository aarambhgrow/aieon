'use client';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/contact/Hero';
import ContactChannels from '../components/contact/ContactChannels';
import QuickEnquiry from '../components/contact/QuickEnquiry';
import EnquiryExpectations from '../components/contact/EnquiryExpectations';

export default function ContactPage() {
  return (
    <div className="">
      <Header />

      <main className="min-h-screen">
        <Hero />
        <ContactChannels />
        <QuickEnquiry />
        <EnquiryExpectations />
      </main>
      <Footer />
    </div>
  );
}