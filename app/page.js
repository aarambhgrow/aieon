import Header from './components/layout/Header';
import Hero from './components/home/Hero';
import BrandPortfolio from './components/home/BrandPortfolio';
import BusinessImpact from './components/home/BusinessImpact';
import WhatWeDeliver from './components/home/WhatWeDeliver';
import WhyAims from './components/home/WhyAims';
import CallToAction from './components/layout/CTA';
import Footer from './components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-100 font-sans">
      <Header />
      <main>
        <Hero />
        <BrandPortfolio />
        <BusinessImpact />
        <WhatWeDeliver />
        <WhyAims />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}