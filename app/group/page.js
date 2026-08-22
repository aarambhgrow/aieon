'use client';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/group/Hero';
import InteractiveMap from '../components/group/InteractiveMap';
import BranchDirectory from '../components/group/BranchDirectory';
import GroupCompanies from '../components/group/GroupCompanies';
import GroupEcosystem from '../components/group/GroupEcosystem';
import CallToAction from '../components/layout/CTA';

export default function GroupPage() {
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