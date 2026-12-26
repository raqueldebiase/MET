import { ReactNode } from 'react';
import './globals.css';
import { Header } from './components/organisms/Header';
import { Footer } from './components/organisms/Footer';

interface LayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <title>Virtual Exhibitions | The Met Collection</title>
        <meta name="description" content="Themed virtual exhibitions built with The Metropolitan Museum of Art Collection API" />
      </head>
      <body className="relative">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
