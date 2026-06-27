'use client';

import Navigation from '@/components/fitness/Navigation';
import HeroSection from '@/components/fitness/HeroSection';
import Footer from '@/components/fitness/Footer';
import { motion } from 'framer-motion';
import { ArrowRight, Dumbbell, Shield, Activity, Calendar, Award, Star, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] overflow-x-hidden">
      <Navigation />

      <main>
        {/* Cinematic Hero */}
        <HeroSection />

        <div className="section-divider" />

        {/* Philosophy & Club Highlights Teaser */}
        <section className="py-24 px-4 max-w-7xl mx-auto relative">
          <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Our Philosophy</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                WHERE BIOMECHANICS MEETS PEAK PERFORMANCE
              </h2>
              <p className="text-white/50 leading-relaxed text-sm md:text-base">
                Precision Fitness is more than a workout space. It's a high-performance biomechanics laboratory engineered for elite results. We integrate state-of-the-art diagnostic tracking, Olympic-grade machinery, and scientific recovery protocols under one premium roof.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand-orange hover:text-brand-orange/80 transition-colors group"
                >
                  Inside Precision Studio
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center">
                  <Dumbbell className="w-5 h-5 text-brand-orange" />
                </div>
                <h3 className="text-base font-bold text-white uppercase tracking-wider">Olympic Training Zone</h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  Train with the world's finest. Eleiko competition plates, custom hammer strength plate-loaded gear, and specialized lifting platforms.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-brand-gold" />
                </div>
                <h3 className="text-base font-bold text-white uppercase tracking-wider">Science-Backed Recovery</h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  Accelerate healing. Instant access to full-body cryotherapy chambers, high-intensity infrared saunas, and hyperbaric oxygen pods.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-brand-orange" />
                </div>
                <h3 className="text-base font-bold text-white uppercase tracking-wider">Biometric Optimization</h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  We track what matters. Integration with smart wearables, dynamic metabolic typing, and real-time power metrics during every set.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-brand-gold" />
                </div>
                <h3 className="text-base font-bold text-white uppercase tracking-wider">Bespoke Programming</h3>
                <p className="text-xs text-white/40 leading-relaxed">
                  No cookie-cutter routines. Workouts continuously adapted to your specific metabolic rate, hormone profiles, and lifestyle factors.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Programs / Training Teaser */}
        <section className="py-24 px-4 bg-[#0a0a0d] relative">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4 max-w-xl">
                <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Performance Catalog</span>
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
                  ELITE PROGRAMMING TAILORED TO YOUR GOALS
                </h2>
              </div>
              <div>
                <Link
                  href="/programs"
                  className="btn-neon px-8 py-4 rounded-full text-xs uppercase tracking-widest font-black inline-flex items-center gap-2 group"
                >
                  View Full Schedule
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Metabolic HIIT',
                  desc: 'High-intensity conditioning designed to skyrocket calorie output and sustain fat oxidization for up to 36 hours post-workout.',
                  kcal: '750-900 kcal/hr',
                  focus: 'Fat Loss & Endurance'
                },
                {
                  title: 'Kinetic Hypertrophy',
                  desc: 'Scientific muscle building focusing on mechanical tension, progressive overload parameters, and optimal ranges of motion.',
                  kcal: '500-650 kcal/hr',
                  focus: 'Muscle Gain & Strength'
                },
                {
                  title: 'Athletic Conditioning',
                  desc: 'Incorporate sports-specific training principles. Enhance agility, explosive vertical leap, speed variables, and core integrity.',
                  kcal: '600-800 kcal/hr',
                  focus: 'Power & Performance'
                }
              ].map((prog) => (
                <div key={prog.title} className="glass-card rounded-2xl p-8 border border-white/5 flex flex-col justify-between min-h-[300px]">
                  <div className="space-y-4">
                    <h3 className="text-xl font-black text-white uppercase tracking-wider">{prog.title}</h3>
                    <p className="text-xs text-white/40 leading-relaxed">{prog.desc}</p>
                  </div>
                  <div className="pt-6 border-t border-white/5 flex justify-between items-center text-xs">
                    <span className="text-white/50">Target: <strong className="text-white">{prog.focus}</strong></span>
                    <span className="text-brand-orange font-bold">{prog.kcal}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Transformations Teaser */}
        <section className="py-24 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Proven Results</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                REAL JOURNEYS. SCIENTIFIC PROGRESS.
              </h2>
              <p className="text-white/50 leading-relaxed text-sm md:text-base">
                Our members achieve their objectives because we remove the guesswork. Track every variable, analyze composition shifts, and optimize workout efficiency. See the real structural changes our members undergo.
              </p>
              
              <div className="grid grid-cols-2 gap-6 py-4">
                <div className="space-y-1">
                  <span className="text-2xl font-black text-brand-orange">14,200+</span>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Goals Met</p>
                </div>
                <div className="space-y-1">
                  <span className="text-2xl font-black text-white">99.2%</span>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Success Ratio</p>
                </div>
              </div>

              <div>
                <Link
                  href="/transformations"
                  className="btn-outline-neon px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold inline-flex items-center gap-2"
                >
                  Interactive Before & Afters <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 glass rounded-3xl p-6 border border-white/5 relative overflow-hidden flex flex-col items-center">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-brand-orange/5 to-transparent pointer-events-none" />
              
              {/* Dynamic visual preview of Before & After */}
              <div className="w-full aspect-[4/3] rounded-2xl bg-zinc-900 border border-white/10 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 flex divide-x divide-white/10">
                  <div className="w-1/2 h-full bg-gradient-to-r from-zinc-800 to-zinc-900 flex items-center justify-center text-center p-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest block mb-2">Before</span>
                      <span className="text-2xl font-black text-white/40">24% BF</span>
                      <p className="text-[9px] text-white/20 mt-1">Unregulated Diet & Fatigue</p>
                    </div>
                  </div>
                  <div className="w-1/2 h-full bg-gradient-to-r from-zinc-950 to-zinc-900 flex items-center justify-center text-center p-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-brand-orange tracking-widest block mb-2">After 12 Weeks</span>
                      <span className="text-2xl font-black text-brand-orange">11% BF</span>
                      <p className="text-[9px] text-brand-orange/60 mt-1">Kinetic Training & Bio-Nutrition</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-4 bg-[#08080a]/90 border border-white/10 rounded-full px-4 py-1.5 text-[10px] text-white uppercase font-bold tracking-widest shadow-lg">
                  Drag Slider on Transformation Page
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Tools Section Teaser */}
        <section className="py-24 px-4 bg-[#0a0a0d] relative">
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-gold/3 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6 order-last lg:order-first">
              <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">AI & Diagnostics Hub</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                CALCULATE YOUR WORKOUT METRICS INSTANTLY
              </h2>
              <p className="text-white/50 leading-relaxed text-sm md:text-base">
                Try our custom interactive tools. Set your physiological variables, estimate daily caloric intake limits, calculate body index status, and generate a structured 5-day training split using our automated wizard.
              </p>
              <div>
                <Link
                  href="/tools"
                  className="btn-neon px-8 py-4 rounded-full text-xs uppercase tracking-widest font-black inline-flex items-center gap-2 group"
                >
                  Access Toolkit Hub
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-2">
                <span className="text-[10px] uppercase font-black text-brand-orange">Tool 01</span>
                <h4 className="text-base font-bold text-white uppercase tracking-wider">AI Fitness Coach</h4>
                <p className="text-xs text-white/40">Chat instantly with our fitness engine regarding routines, diet, and recovery tips.</p>
              </div>
              <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-2">
                <span className="text-[10px] uppercase font-black text-brand-gold">Tool 02</span>
                <h4 className="text-base font-bold text-white uppercase tracking-wider">BMI & Composition Calculator</h4>
                <p className="text-xs text-white/40">Determine body mass categories based on weight-to-height scaling variables.</p>
              </div>
              <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-2">
                <span className="text-[10px] uppercase font-black text-brand-orange">Tool 03</span>
                <h4 className="text-base font-bold text-white uppercase tracking-wider">Macros Breakdown Tracker</h4>
                <p className="text-xs text-white/40">Input energy totals to generate exact splits of Protein, Fats, and Carbs.</p>
              </div>
              <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-2">
                <span className="text-[10px] uppercase font-black text-brand-gold">Tool 04</span>
                <h4 className="text-base font-bold text-white uppercase tracking-wider">5-Day Training Planner</h4>
                <p className="text-xs text-white/40">Select targets (strength, lean mass) to export custom-suited weekly training splits.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Pricing / Membership Teaser */}
        <section className="py-24 px-4 max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">MEMBERSHIP TIERS</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
              INVEST IN YOUR TRANSFORMATION
            </h2>
            <p className="text-white/40 text-sm">
              Select an option designed to complement your current training frequency and long-term targets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Precision Classic',
                price: '$79',
                desc: 'Essential club access including Olympic platforms, general cardio zones, and locker rooms.',
                features: ['Full Gym Floor Access', 'Basic Equipment Induction', 'Locker Room & Shower Access']
              },
              {
                name: 'Precision Pro',
                price: '$149',
                desc: 'Our most popular path. Unlocks the Biometric Zone and Recovery Suite access privileges.',
                features: ['All Classic Perks Included', '4 Monthly PT Personal Sessions', 'Full Recovery Lab Access', 'Biometric Assessment Tracker'],
                popular: true
              },
              {
                name: 'Precision Elite',
                price: '$249',
                desc: 'Uncompromising wellness. Unlimited coaching, cryo protocols, and recovery features.',
                features: ['All Pro Perks Included', 'Unlimited Personal Training Sessions', 'Full VIP Lounge Access', 'Custom Monthly Nutrition Prep']
              }
            ].map((plan) => (
              <div key={plan.name} className={`glass-card rounded-2xl p-8 border relative ${plan.popular ? 'border-brand-orange/40 bg-brand-orange/[0.02]' : 'border-white/5'} flex flex-col justify-between min-h-[400px]`}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-orange text-black text-[9px] uppercase font-black tracking-widest rounded-full">
                    Recommended TIER
                  </span>
                )}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-lg font-black uppercase tracking-wider text-white">{plan.name}</h3>
                    <p className="text-xs text-white/40 leading-relaxed">{plan.desc}</p>
                  </div>
                  <div className="text-3xl md:text-4xl font-black text-white flex items-baseline">
                    <span>{plan.price}</span>
                    <span className="text-xs font-semibold text-white/40 ml-1">/ month</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-white/60">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-8">
                  <Link
                    href="/membership"
                    className={`w-full py-3.5 rounded-full text-xs uppercase tracking-widest font-black text-center transition-all block ${
                      plan.popular
                        ? 'btn-neon'
                        : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                    }`}
                  >
                    Select Plan
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="section-divider" />

        {/* Contact Teaser */}
        <section className="py-24 px-4 bg-[#0a0a0d] relative">
          <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">VISIT THE CLUB</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
              READY TO LAUNCH YOUR PERFORMANCE PHASE?
            </h2>
            <p className="text-white/50 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              Have questions about pricing, facilities, or personal trainers? Contact our concierge team or book a complimentary tour of the gym facilities today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact" className="btn-neon px-8 py-4 rounded-full text-xs uppercase tracking-widest font-black inline-flex items-center justify-center gap-2">
                Inquire & Book Tour <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact#faq" className="btn-outline-neon px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold">
                Read FAQ Details
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}