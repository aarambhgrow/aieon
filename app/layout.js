import './globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata = {
  metadataBase: new URL('https://your-domain.com'),

  title: {
    default:
      'AIMS Sales & Services | Reliable Equipment & Industrial Solutions',
    template: '%s | AIMS Sales & Services',
  },

  description:
    'AIMS Sales & Services provides dependable construction equipment, industrial solutions, lubricants, tyres and electric mobility products, backed by professional sales, service and customer support across Gujarat.',

  keywords: [
    'AIMS Sales & Services',
    'construction equipment Gujarat',
    'construction equipment Ahmedabad',
    'L&T Construction Equipment',
    'Komatsu equipment',
    'Propel Industries',
    'ExxonMobil Lubricants',
    'ASCENSO Tyres',
    'PROPEL EV',
    'industrial solutions Gujarat',
    'equipment sales and service',
  ],

  authors: [
    {
      name: 'AIMS Sales & Services',
    },
  ],

  creator: 'AIMS Sales & Services',
  publisher: 'AIMS Sales & Services',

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
    siteName: 'AIMS Sales & Services',

    title:
      'AIMS Sales & Services | Reliable Equipment. Trusted Service. Powerful Performance.',

    description:
      'Dependable construction equipment, industrial solutions, lubricants, tyres and electric mobility products backed by professional sales, service and customer support.',

    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AIMS Sales & Services',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title:
      'AIMS Sales & Services | Reliable Equipment. Trusted Service. Powerful Performance.',

    description:
      'Construction equipment, industrial solutions, lubricants, tyres and electric mobility products across Gujarat.',

    images: ['/og-image.jpg'],
  },

  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.className}>
      <body className="bg-[#F8FAFC] text-[#171717] antialiased selection:bg-[#F1B030] selection:text-[#124469]">
        {children}
      </body>
    </html>
  );
}