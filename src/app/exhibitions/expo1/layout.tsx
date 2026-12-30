import { ReactNode } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Heavenly Heralds | The Met Collection',
  description: 'The Annunciation in Renaissance and Medieval Art',
};

interface LayoutProps {
  children: ReactNode;
}

export default function Expo1Layout({ children }: LayoutProps) {
  return children;
}
