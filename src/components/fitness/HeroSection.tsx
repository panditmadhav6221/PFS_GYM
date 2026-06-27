'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { ChevronRight, ArrowRight, Zap, Target, Star, Shield } from 'lucide-react';
import Link from 'next/link';

function FloatingParticle({ delay, x, size, duration, isOrange }: { delay: number; x: number; size: number; duration: number; isOrange: boolean }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        bottom: '-10px',
        width: size,
        height: size,
        background: `radial-gradient(circle, ${isOrange ? 'rgba(255,82,0,0.4)' : 'rgba(229,169,59,0.3)'}, transparent)`,
      }}
      animate={{
        y: [0, -1200],
        opacity: [0, 0.8, 0],
        scale: [0, 1.2, 0.4],
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

function StatCounter({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(value / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 25);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-4 border-r border-white/5 last:border-0 md:p-6">
      <div className="text-3xl md:text-5xl font-black text-white tracking-tight flex items-baseline gap-0.5">
        <span>{count.toLocaleString()}</span>
        <span className="text-brand-orange text-2xl md:text-3xl font-extrabold">{suffix}</span>
      </div>
      <div className="text-[10px] md:text-xs text-white/40 mt-1 uppercase tracking-[0.2em] font-semibold text-center">{label}</div>
    </div>
  );
}

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: i * 0.5,
    x: (i * 43 + 7) % 100,
    size: (i % 3) + 2,
    duration: 10 + (i % 3) * 2,
    isOrange: i % 2 === 0,
  }));

  return (
    <section id="home" ref={ref} className="relative min-h-screen overflow-hidden flex flex-col justify-between py-24 md:py-32">
      {/* Background Simulation - Premium Gym Video & Charcoal/Orange Glow */}
      <motion.div className="absolute inset-0" style={{ scale }}>
        <div className="absolute inset-0 bg-[#08080a]" />
        
        {/* Loop Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        >
          <source
            src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0227e331b20649493902091c6e1e63a&profile_id=139&oauth2_token_id=57447761"
            type="video/mp4"
          />
          {/* Fallback Unsplash Premium Gym Photo */}
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80"
            alt="Gym Performance Lab"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </video>

        <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c0e]/80 via-[#14110f]/90 to-[#1c120c]/90 z-10" />
        <div className="absolute inset-0 grid-pattern opacity-20 z-10" />
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-[#08080a]/60 z-10" />
        
        {/* Animated Solar light streaks */}
        <motion.div
          className="absolute top-1/4 left-0 w-[500px] h-[2px] bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent"
          animate={{ x: ['-100%', '100vw'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-0 w-[400px] h-[2px] bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent"
          animate={{ x: ['100vw', '-100%'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear', delay: 2 }}
        />

        {/* Ambient radial glows */}
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-gold/3 rounded-full blur-[130px] pointer-events-none" />
      </motion.div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <FloatingParticle key={p.id} {...p} />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 w-full flex-grow flex flex-col justify-center relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
            {/* Brand Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full border border-white/5 bg-white/[0.02]"
            >
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/70 font-black">Elite Performance Lab</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight uppercase"
              >
                STRENGTHEN
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-white to-brand-gold">
                  YOUR FOCUS
                </span>
                ELEVATE YOUR LIFE
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm md:text-lg text-white/50 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              Step into a premium biometric training facility engineered to unlock peak performance.
              Powered by advanced analysis, elite coaching, and Olympic-tier equipment.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
            >
              <Link href="/membership" className="btn-neon px-8 py-4 rounded-full text-xs uppercase tracking-widest font-black flex items-center justify-center gap-2 group">
                Begin Transformation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/programs" className="btn-outline-neon px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2">
                Explore Programs
              </Link>
            </motion.div>
          </div>

          {/* Featured Dynamic Card / Interactive Hero widget */}
          <div className="lg:col-span-4 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="glass-card rounded-2xl p-6 border border-white/10 space-y-4 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-[40px] pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-orange/15 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-brand-orange" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-white uppercase tracking-wider">Today's Class</h3>
                    <p className="text-[10px] text-white/40">Highly Rated</p>
                  </div>
                </div>
                <span className="text-[9px] uppercase font-black px-2 py-1 rounded bg-brand-orange/20 text-brand-orange border border-brand-orange/25">
                  Live
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-lg font-black text-white uppercase tracking-wide">Metabolic Conditioning</h4>
                <p className="text-xs text-white/50 leading-relaxed">
                  High-threshold HIIT session combined with kinetic analysis to maximize calorie burn and metabolic speed.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
                  <span className="text-[9px] text-white/30 uppercase font-bold block mb-1">Burn Rate</span>
                  <span className="text-sm font-bold text-white">850+ kcal/hr</span>
                </div>
                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
                  <span className="text-[9px] text-white/30 uppercase font-bold block mb-1">Intensity</span>
                  <span className="text-sm font-bold text-brand-orange">Vigorous</span>
                </div>
              </div>

              <Link href="/programs" className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-[10px] uppercase font-black tracking-widest text-center transition-all flex items-center justify-center gap-1">
                Book Slot <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 bg-[#0a0a0c]/80 glass border border-white/5 rounded-2xl mt-16 md:mt-24 divide-x divide-white/5"
        >
          <StatCounter value={14200} suffix="+" label="Members Transformed" />
          <StatCounter value={99.2} suffix="%" label="Success Ratio" />
          <StatCounter value={32} suffix="+" label="Elite Coaches" />
          <StatCounter value={24} suffix="/7" label="All-Access Hours" />
        </motion.div>
      </div>

      {/* Scroll Down Hint */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[9px] uppercase tracking-[0.25em] text-white/30 font-bold">Discover More</span>
        <div className="w-4 h-7 rounded-full border border-white/20 flex items-start justify-center p-0.5">
          <motion.div
            className="w-1 h-1.5 bg-brand-orange rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}