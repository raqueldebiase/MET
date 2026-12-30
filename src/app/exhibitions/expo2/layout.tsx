import { ReactNode } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Capital Letters | The Met Collection',
  description: 'Decorated initials in manuscripts and book pages',
};

interface LayoutProps {
  children: ReactNode;
}

export default function Expo2Layout({ children }: LayoutProps) {
  return children;
}
