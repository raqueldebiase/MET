import { ReactNode } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Header } from './components/organisms/Header';
import { Footer } from './components/organisms/Footer';

export const metadata: Metadata = {
  title: 'Virtual Exhibitions | The Met Collection',
  description: 'Themed virtual exhibitions built with The Metropolitan Museum of Art Collection API',
};

interface LayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body className="relative">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
