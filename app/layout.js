import './globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata = {
  title: 'AEON Infra Solutions | Construction & Industrial Solutions',
  description:
    'AEON Infra Solutions provides construction equipment, industrial solutions, lubricants, tyres, and electric mobility products with professional sales, service, and support.',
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