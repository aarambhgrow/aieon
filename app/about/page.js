'use client';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/about/Hero';
import CompanyOverview from '../components/about/CompanyOverview';
import MissionVision from '../components/about/MissionVision';
import CoreValues from '../components/about/CoreValues';
import Leadership from '../components/about/Leadership';
import JourneyMilestones from '../components/about/JourneyMilestones';
// import AwardsRecognition from '../components/about/AwardsRecognition';
import CallToAction from '../components/layout/CTA';

export default function AboutPage() {
  return (
    <div className="">
      <Header />

      <main className="min-h-screen">
        <Hero />
        <CompanyOverview />
        <MissionVision />
        <CoreValues />
        <Leadership />
        <JourneyMilestones />
        {/* <AwardsRecognition /> */}
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}