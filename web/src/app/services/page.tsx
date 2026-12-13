// src/app/services/page.tsx
import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore specialized services in Web3 Development, AI/ML Integration, Public Relations, and Visual Design by Nawa.',
};

export default function ServicesPage() {
  return <ServicesClient />;
}