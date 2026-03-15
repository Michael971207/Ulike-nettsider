import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Providers from './providers';

export const metadata = {
  title: 'Bvolae Studios',
  description: 'Premium websites, booking flows, and practical support for modern businesses.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en"><body><Providers><div className="site-shell"><Navbar /><main>{children}</main><Footer /></div></Providers></body></html>
  );
}