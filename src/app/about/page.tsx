'use client';

import Navigation from '@/components/fitness/Navigation';
import Footer from '@/components/fitness/Footer';
import { motion } from 'framer-motion';
import { Award, Dumbbell, Star, Instagram, ChevronRight, CheckCircle2, Shield, Heart } from 'lucide-react';
import Link from 'next/link';

const trainers = [
  {
    name: 'Sarah Chen',
    role: 'Strength & Conditioning',
    certifications: ['NSCA-CSCS', 'FMS Level 2', 'PrecisionFit AI'],
    experience: '12 years',
    clients: '500+',
    specialty: 'Olympic Weightlifting',
    initials: 'SC',
    gradient: 'from-brand-orange to-[#cc3b00]',
    bio: 'Former Olympic team weightlifting consultant specializing in velocity-based training methods and kinetic profiling.'
  },
  {
    name: 'Mike Torres',
    role: 'HIIT & Functional Training',
    certifications: ['ACE-CPT', 'CrossFit L3', 'TRX Certified'],
    experience: '8 years',
    clients: '800+',
    specialty: 'High-Intensity Training',
    initials: 'MT',
    gradient: 'from-brand-gold to-[#b3861b]',
    bio: 'Expert in metabolic capacity development and anaerobic conditioning parameters. Designed over 20+ specialized training programs.'
  },
  {
    name: 'Dr. Lisa Park',
    role: 'Sports Science & Recovery',
    certifications: ['PhD Sports Sci', 'CSCS', 'FRC Mobility'],
    experience: '15 years',
    clients: '300+',
    specialty: 'Injury Rehabilitation',
    initials: 'LP',
    gradient: 'from-brand-orange to-brand-gold',
    bio: 'Specialist in athletic longevity, biomechanical efficiency corrections, post-surgical recovery, and neural tissue flossing protocols.'
  },
  {
    name: 'James Ali',
    role: 'Combat & Boxing',
    certifications: ['USA Boxing', 'ACE-CPT', 'PrecisionFit AI'],
    experience: '10 years',
    clients: '600+',
    specialty: 'Boxing & MMA Conditioning',
    initials: 'JA',
    gradient: 'from-white/10 to-white/5',
    bio: 'Former professional cruiserweight competitor. Specializes in metabolic conditioning, explosive rotational force, and agility grids.'
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] overflow-x-hidden">
      <Navigation />

      <main className="pt-32 pb-24">
        {/* Intro Section */}
        <section className="px-4 max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Our Story</span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              DESIGNED FOR THE UNCOMPROMISING
            </h1>
            <p className="text-white/50 text-sm md:text-lg leading-relaxed font-medium">
              Precision Fitness Studio was founded on a simple realization: standard gyms rely on generic models. We rebuilt the training framework from the ground up, utilizing modern sports science, tracking automation, and elite recovery diagnostics.
            </p>
          </div>

          {/* Interactive Bento Philosophy */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            <div className="glass-card rounded-2xl p-8 border border-white/5 space-y-4 md:col-span-2">
              <span className="text-[10px] uppercase font-black text-brand-orange">Core Methodology</span>
              <h3 className="text-xl md:text-2xl font-black uppercase text-white tracking-wide">
                Evidence-Based Biomechanical Training
              </h3>
              <p className="text-xs md:text-sm text-white/50 leading-relaxed">
                We believe that results are directly correlated with accuracy. By tracking variables such as bar speed, kinetic power balance, heart-rate recovery rate, and muscle activation ratios, our members train smarter, eliminate plateau variables, and minimize injury parameters.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div>
                  <span className="text-xl font-bold text-white">100%</span>
                  <p className="text-[9px] uppercase tracking-wider text-white/30">Science-Aligned</p>
                </div>
                <div>
                  <span className="text-xl font-bold text-brand-orange">Zero</span>
                  <p className="text-[9px] uppercase tracking-wider text-white/30">Placeholder Workouts</p>
                </div>
                <div className="hidden md:block">
                  <span className="text-xl font-bold text-brand-gold">Real-time</span>
                  <p className="text-[9px] uppercase tracking-wider text-white/30">Data Calibration</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 border border-white/5 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-black text-brand-gold">Our Vision</span>
                <h3 className="text-xl font-black uppercase text-white tracking-wide">Elite Longevity</h3>
                <p className="text-xs text-white/50 leading-relaxed">
                  We prepare your body for decades of peak output, emphasizing mobility, neural recovery, and joint stabilization.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/70">
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-orange" />
                <span>Longevity Protocol Integrated</span>
              </div>
            </div>
          </div>
        </section>

        {/* Facilities Showcase */}
        <section className="py-24 px-4 bg-[#0a0a0d] border-y border-white/5 mt-24 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-brand-orange/3 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="text-center space-y-4 max-w-xl mx-auto">
              <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Our Facility</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
                INSIDE THE LAB
              </h2>
              <p className="text-white/40 text-xs md:text-sm">
                4 premium dedicated spaces engineered for optimization, performance, and muscle recovery.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Olympic Platforms',
                  desc: ' Eleiko competition barbells, solid oak platforms, and plate loading configurations verified to 0.1g margin of error.',
                  space: '3,000 sq.ft'
                },
                {
                  title: 'Biometric Arena',
                  desc: 'IoT-linked machines capturing output curves, peak force velocity, and cardiac responses in real-time.',
                  space: '4,500 sq.ft'
                },
                {
                  title: 'Science Recovery Suite',
                  desc: 'Medical-grade cryotherapy tanks, localized compression, dry-needling zone, and infrared treatment spaces.',
                  space: '2,500 sq.ft'
                },
                {
                  title: 'Members Lounge',
                  desc: 'Specialized nutrient refueling bar, private locker suites, biometric analysis rooms, and focus spaces.',
                  space: '1,500 sq.ft'
                }
              ].map((zone) => (
                <div key={zone.title} className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between min-h-[220px]">
                  <div className="space-y-4">
                    <h3 className="text-base font-black text-white uppercase tracking-wider">{zone.title}</h3>
                    <p className="text-xs text-white/40 leading-relaxed">{zone.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[10px] uppercase font-bold text-white/30">
                    <span>Zone Capacity</span>
                    <span className="text-brand-orange">{zone.space}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coaches / Trainers Section */}
        <section className="py-24 px-4 max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Coaching Staff</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
              ELITE TRAINERS & PHYSIOLOGISTS
            </h2>
            <p className="text-white/40 text-xs md:text-sm">
              Certified biomechanical analysts and personal trainers dedicated to tracking your physical metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainers.map((trainer) => (
              <div
                key={trainer.name}
                className="glass-card rounded-2xl overflow-hidden group border border-white/5 flex flex-col justify-between"
              >
                <div>
                  {/* Avatar Banner */}
                  <div className="relative h-40 bg-white/[0.01] flex items-center justify-center border-b border-white/5">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${trainer.gradient} flex items-center justify-center text-black text-xl font-black shadow-lg shadow-black/40 group-hover:scale-105 group-hover:rotate-1 transition-all duration-300`}>
                      {trainer.initials}
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-8 h-8 rounded-full glass flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                        <Instagram className="w-3.5 h-3.5 text-white/60" />
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-1">
                      <h3 className="text-base font-black text-white uppercase group-hover:text-brand-orange transition-colors">
                        {trainer.name}
                      </h3>
                      <p className="text-brand-orange text-xs font-semibold">{trainer.role}</p>
                    </div>

                    <p className="text-xs text-white/40 leading-relaxed line-clamp-3">
                      {trainer.bio}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {trainer.certifications.map((cert) => (
                        <span key={cert} className="text-[9px] bg-white/5 border border-white/5 text-white/40 px-2 py-0.5 rounded">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Metrics */}
                <div className="p-6 pt-0 mt-auto border-t border-white/5 flex justify-between items-center text-[10px] text-white/30 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-brand-gold" />
                    {trainer.experience} Exp
                  </span>
                  <span>
                    Focus: <strong className="text-white/60">{trainer.specialty.split(' ')[0]}</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive CTA Banner */}
        <section className="px-4 max-w-7xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden bg-gradient-to-br from-white/[0.01] to-transparent">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <span className="text-[10px] uppercase font-black text-brand-orange tracking-widest">Start Today</span>
              <h2 className="text-2xl md:text-4xl font-black text-white uppercase leading-none">Ready to book an elite onboarding session?</h2>
              <p className="text-xs text-white/50 leading-relaxed">
                Unlock full access to the studio floor, biometric analysis, and custom nutrition profiling parameters immediately.
              </p>
            </div>
            <Link href="/membership" className="btn-neon px-8 py-4 rounded-full text-xs uppercase tracking-widest font-black whitespace-nowrap">
              Join Precision Fitness
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
