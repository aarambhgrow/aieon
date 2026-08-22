'use client';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/services/Hero';
import LTEquipment from '../components/services/LTEquipment';
import KomatsuEquipment from '../components/services/KomatsuEquipment';
import PropelIndustries from '../components/services/PropelIndustries';
import ExxonMobilLubricants from '../components/services/ExxonMobilLubricants';
import AscensoTyres from '../components/services/AscensoTyres';
import PropelEV from '../components/services/PropelEV';
import ServiceEcosystem from '../components/services/ServiceEcosystem';
import CallToAction from '../components/layout/CTA';

export default function ServicesPage() {
  return (
    <div className="">
      <Header />

      <main className="min-h-screen">
        <Hero />
        <LTEquipment />
        <KomatsuEquipment />
        <PropelIndustries />
        <ExxonMobilLubricants />
        <AscensoTyres />
        <PropelEV />
        <ServiceEcosystem />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}