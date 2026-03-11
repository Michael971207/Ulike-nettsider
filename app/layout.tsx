import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bloom Garden Florist Demo',
  description: 'Premium florist portfolio demo website',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
