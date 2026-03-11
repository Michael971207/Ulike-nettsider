import { ReactNode } from 'react';
import { Navbar } from './navbar';
import { Footer } from './footer';

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
