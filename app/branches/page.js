'use client';

import { Suspense } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BranchesHero from '../components/branches/Hero';
import FacilityConsole from '../components/branches/FacilityConsole';
import CorridorMatrix from '../components/branches/CorridorMatrix';
import OperationalAssurance from '../components/branches/OperationalAssurance';
import GroupEcosystem from '../components/branches/GroupEcosystem';
import CallToAction from '../components/layout/CTA';

export default function BranchPage() {
  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans">
      <Header />

      <main className="min-h-screen">
        {/* 01: Panoramic Regional Hero with Live Gujarat Fleet Telemetry */}
        <BranchesHero />

        {/* 02: Interactive Master Facility Console (The 6 Flagship Hubs) */}
        <Suspense fallback={null}>
          <FacilityConsole />
        </Suspense>

        {/* 03: Strategic Gujarat Corridors & Logistics Arteries (NH-47, NH-48, NH-53, NH-27) */}
        <CorridorMatrix />

        {/* 04: Technical Capabilities & Fleet Assurance Standards */}
        <OperationalAssurance />

        {/* 05: Corporate Holding Hierarchy & Division Routing */}
        <GroupEcosystem />

        {/* 06: Executive Industrial Consultation Terminal */}
        <CallToAction 
          badge="STATEWIDE 6-DEPOT NETWORK"
          headline={<>Connect with Your Nearest <span className="text-[#F1B030]">Regional Service Depot</span></>}
          description="Depots stationed in Ahmedabad, Vadodara, Surat, Rajkot, Gandhidham, and Mehsana guarantee emergency parts dispatch and on-site mechanics within hours."
          actionText="Dispatch Emergency Support"
          actionLink="/contact"
        />
      </main>

      <Footer />
    </div>
  );
}
