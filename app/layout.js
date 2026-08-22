import './globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800']
});

export const metadata = {
  title: 'AIMS Group | Aeon Infra Solutions',
  description: 'Heavy machinery, equipment, and infrastructure solutions.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.className}>
      <body className="bg-[#124469] text-white antialiased selection:bg-[#F1B030] selection:text-[#124469]">
        {children}
      </body>
    </html>
  );
}