import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import AboutHero from '../components/about/AboutHero';
import AboutProfileGenesis from '../components/about/AboutProfileGenesis';
import AboutVisionMissionValues from '../components/about/AboutVisionMissionValues';
import AboutGroupConglomerate from '../components/about/AboutGroupConglomerate';
import AboutInfrastructureNetwork from '../components/about/AboutInfrastructureNetwork';
import AboutBoardOfDirectors from '../components/about/AboutBoardOfDirectors';
import AboutExecutiveCTA from '../components/about/AboutExecutiveCTA';

export const metadata = {
  title: 'Company Profile & About Us | AIMS Group of Companies | Gujarat',
  description:
    'AIMS Group of Companies profile: 38+ years heritage, authorized partners for Komatsu, L&T, ExxonMobil, Propel, and ASCENSO across Gujarat. Overview, Vision, Mission, Core Values, Group Entities, Infrastructure, and Board of Directors.',
  keywords: [
    'About AIMS Group',
    'AIMS Group Company Profile',
    'AIMS Group Vision Mission',
    'AIMS Group Core Values',
    'Kamal Kumar Patel',
    'Jayesh Kumar Patel',
    'Apurv Patel',
    'Grathit Patel',
    'L&T Ripples Kamal Patel',
    'AIMS Sales and Services Pvt Ltd',
    'AIMS Corporation',
    'AEON Infra Solutions',
    'Komatsu dealer Gujarat',
    'Komatsu excavator dealer Ahmedabad',
    'L&T construction machinery Gujarat',
    'ExxonMobil lubricants distributor Gujarat',
    'Propel crushing plants Gujarat',
    'ASCENSO tyres Gujarat',
    'PROPEL EV electric dump truck Gujarat',
    'industrial equipment Gujarat',
    'heavy machinery spare parts Ahmedabad',
    'ISO 9001 certified machinery dealer Gujarat',
  ],
  alternates: {
    canonical: 'https://aimsgroup.co.in/about',
  },
  openGraph: {
    title: 'Company Profile | AIMS Group of Companies | Heavy Equipment & Lubricants',
    description:
      'Premier industrial partner for Komatsu, L&T, ExxonMobil, Propel, and ASCENSO across Gujarat with 6 regional service depots. Profiled in L&T Ripples.',
    url: 'https://aimsgroup.co.in/about',
    siteName: 'AIMS Group of Companies',
    images: [
      {
        url: '/images/aims-promoters-founders.jpg',
        width: 1024,
        height: 682,
        alt: 'AIMS Group Promoters - Grathit, Jayeshkumar, Kamalkumar and Apurv Patel',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://aimsgroup.co.in/#organization',
        name: 'AIMS Group of Companies',
        url: 'https://aimsgroup.co.in',
        logo: 'https://aimsgroup.co.in/images/white-logo.png',
        foundingDate: '1986',
        founders: [
          {
            '@type': 'Person',
            name: 'Kamal Kumar Patel',
            jobTitle: 'Founder & Managing Director',
          },
          {
            '@type': 'Person',
            name: 'Jayesh Kumar Patel',
            jobTitle: 'Co-Founder & Director of Operations',
          },
          {
            '@type': 'Person',
            name: 'Apurv Patel',
            jobTitle: 'Executive Director',
          },
          {
            '@type': 'Person',
            name: 'Grathit Patel',
            jobTitle: 'Technical Director',
          },
        ],
        description:
          'Premier industrial conglomerate and authorized partner for Komatsu, L&T, ExxonMobil, Propel, and ASCENSO across Gujarat with 38+ years of heritage, featured in Larsen & Toubro Ripples publication.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ahmedabad',
          addressRegion: 'Gujarat',
          addressCountry: 'IN',
        },
        subOrganization: [
          {
            '@type': 'Organization',
            name: 'AIMS Sales and Services Pvt. Ltd.',
            description:
              'Authorized Komatsu and L&T Heavy Construction & Mining Equipment Dealership and Precision Service in Gujarat.',
          },
          {
            '@type': 'Organization',
            name: 'AIMS Corporation',
            description:
              'Authorized ExxonMobil Industrial & Automotive Lubricants and Fluid Solutions in Gujarat.',
          },
          {
            '@type': 'Organization',
            name: 'AEON Infra Solutions',
            description:
              'Propel Aggregate Crushing Plants, ASCENSO OTR Tyres, and PROPEL EV Heavy Commercial Electric Mobility.',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://aimsgroup.co.in',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'About Us',
            item: 'https://aimsgroup.co.in/about',
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans selection:bg-[#F1B030] selection:text-[#0B2545]">
      {/* Schema.org Structured JSON-LD for Google SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main className="min-h-screen bg-white">
        {/* 01: Panoramic Single-Screen Hero */}
        <AboutHero />

        {/* 02: Company Profile & Corporate Genesis (Overview & 38+ Years Track Record) */}
        <AboutProfileGenesis />

        {/* 03: Vision, Mission & Core Values (Pillars & Purpose) */}
        <AboutVisionMissionValues />

        {/* 04: Group Conglomerate (3 Operating Companies & 6 Core Business Sectors) */}
        <AboutGroupConglomerate />

        {/* 05: Infrastructure & Regional Presence (6 Service Depots & Field SLAs) */}
        <AboutInfrastructureNetwork />

        {/* 06: Board of Directors & Promoter Governance (L&T Ripples Archival Feature) */}
        <AboutBoardOfDirectors />

        {/* 07: Light-Themed Executive Consultation Terminal */}
        <AboutExecutiveCTA />
      </main>

      <Footer />
    </div>
  );
}
