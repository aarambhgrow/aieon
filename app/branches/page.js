'use client';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/branches/Hero';
import InteractiveMap from '../components/branches/InteractiveMap';
import BranchDirectory from '../components/branches/BranchDirectory';
import GroupCompanies from '../components/branches/GroupCompanies';
import GroupEcosystem from '../components/branches/GroupEcosystem';
import CallToAction from '../components/layout/CTA';

export default function BranchPage() {
  return (
    <div className="">
      <Header />

      <main className="min-h-screen">
        <Hero />
        <InteractiveMap />
        <BranchDirectory />
        <GroupCompanies />
        <GroupEcosystem />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}