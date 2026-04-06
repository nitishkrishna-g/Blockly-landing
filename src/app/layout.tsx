import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import BottomBlur from '@/components/BottomBlur';

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '600', '800']
});

export const metadata: Metadata = {
  title: 'Blockly | Learn by Building',
  description: 'Crack the logic, build with blocks.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        {children}
        <BottomBlur />
      </body>
    </html>
  );
}
