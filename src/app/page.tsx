'use client';

import dynamic from 'next/dynamic';
import Navigation from '@/components/fitness/Navigation';
import HeroSection from '@/components/fitness/HeroSection';
import AboutSection from '@/components/fitness/AboutSection';
import MembershipSection from '@/components/fitness/MembershipSection';
import TrainingSection from '@/components/fitness/TrainingSection';
import TransformationsSection from '@/components/fitness/TransformationsSection';
import TrainersSection from '@/components/fitness/TrainersSection';
import TestimonialsBlogSection from '@/components/fitness/TestimonialsBlogSection';
import ToolsSection from '@/components/fitness/ToolsSection';
import ContactSection from '@/components/fitness/ContactSection';
import Footer from '@/components/fitness/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050510] text-[#f0f0ff] overflow-x-hidden">
      <Navigation />

      <main>
        <HeroSection />

        <div className="section-divider" />
        <AboutSection />

        <div className="section-divider" />
        <MembershipSection />

        <div className="section-divider" />
        <TrainingSection />

        <div className="section-divider" />
        <TransformationsSection />

        <div className="section-divider" />
        <TrainersSection />

        <div className="section-divider" />
        <TestimonialsBlogSection />

        <div className="section-divider" />
        <ToolsSection />

        <div className="section-divider" />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}