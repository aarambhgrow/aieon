import './globals.css';
import { CompanyProvider } from './context/CompanyContext';

export const metadata = {
  metadataBase: new URL('https://aimsgroup.co.in'),

  title: {
    default:
      'AIMS Group of Companies | Heavy Equipment, Lubricants, Infrastructure & Clean EV Mobility',
    template: '%s | AIMS Group of Companies',
  },

  description:
    'AIMS Group of Companies comprises AIMS Sales and Services Pvt. Ltd., AIMS Corporation, and AEON Infra Solutions - delivering dependable Komatsu & L&T construction equipment, ExxonMobil industrial lubricants, Propel crushing plants, Ascenso tyres, and PROPEL EV commercial haulage across Gujarat.',

  keywords: [
    'AIMS Group of Companies',
    'AIMS Sales and Services Pvt Ltd',
    'AIMS Corporation',
    'AEON Infra Solutions',
    'construction equipment Gujarat',
    'construction equipment Ahmedabad',
    'L&T Construction Equipment',
    'Komatsu equipment dealership Gujarat',
    'Propel Industries crushers',
    'ExxonMobil Lubricants Gujarat',
    'ASCENSO Tyres Gujarat',
    'PROPEL EV electric dump truck',
    'industrial equipment sales and service Ahmedabad',
    'heavy machinery spare parts Gujarat',
  ],

  authors: [
    {
      name: 'AIMS Group of Companies',
    },
  ],

  creator: 'AIMS Group of Companies',
  publisher: 'AIMS Group of Companies',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'AIMS Group of Companies',

    title:
      'AIMS Group of Companies | Heavy Equipment, Lubricants, Infrastructure & EV Mobility',

    description:
      'Integrated conglomerate encompassing AIMS Sales and Services Pvt. Ltd., AIMS Corporation, and AEON Infra Solutions. Engineered for uptime, industrial excellence, and trusted service across Gujarat.',

    images: [
      {
        url: '/images/white-logo.png',
        width: 1200,
        height: 630,
        alt: 'AIMS Group of Companies',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title:
      'AIMS Group of Companies | Heavy Equipment, Lubricants, Infrastructure & EV Mobility',

    description:
      'AIMS Group: AIMS Sales & Services Pvt. Ltd., AIMS Corporation, AEON Infra Solutions.',

    images: ['/images/white-logo.png'],
  },

  icons: {
    icon: '/images/favicon.png',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://aimsgroup.co.in/#group',
      name: 'AIMS Group of Companies',
      url: 'https://aimsgroup.co.in',
      logo: 'https://aimsgroup.co.in/images/white-logo.png',
      description:
        'Corporate parent conglomerate delivering heavy earthmoving equipment, ExxonMobil industrial lubricants, aggregate crushing plants, and clean electric mobility across Gujarat.',
      telephone: '+919913478044',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'A/7, Ratna Business Hub, Opp. BP Petrol Pump, Sanathal Changodar Road, Navapura',
        addressLocality: 'Ahmedabad',
        addressRegion: 'Gujarat',
        postalCode: '382210',
        addressCountry: 'IN',
      },
      subOrganization: [
        {
          '@type': 'Organization',
          name: 'AIMS Sales and Services Pvt. Ltd.',
          description:
            'Authorized dealership and service provider for Komatsu earthmovers and L&T construction equipment across Gujarat.',
          telephone: '+919913478044',
          email: 'sales@aimssales.com',
        },
        {
          '@type': 'Organization',
          name: 'AIMS Corporation',
          description:
            'Authorized distributor for ExxonMobil lubricants, Mobil Delvac, synthetic gear oils, and Mobil ServSM oil testing in Gujarat.',
          telephone: '+919913478044',
          email: 'corporate@aimscorp.in',
        },
        {
          '@type': 'Organization',
          name: 'AEON Infra Solutions',
          description:
            'Infrastructure division providing Propel aggregate crushing and screening plants, ASCENSO off-highway tyres, and PROPEL EV heavy commercial electric dump trucks.',
          telephone: '+919913478044',
          email: 'contact@aeoninfra.com',
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#F8FAFC] text-[#171717] antialiased selection:bg-[#F1B030] selection:text-[#124469]">
        <CompanyProvider>
          {children}
        </CompanyProvider>
      </body>
    </html>
  );
}
