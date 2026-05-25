import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="grain min-h-screen">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
