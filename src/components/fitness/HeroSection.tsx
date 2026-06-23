'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

function FloatingParticle({ delay, x, size, duration, isBlue }: { delay: number; x: number; size: number; duration: number; isBlue: boolean }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        bottom: '-10px',
        width: size,
        height: size,
        background: `radial-gradient(circle, ${isBlue ? 'rgba(0,212,255,0.6)' : 'rgba(168,85,247,0.6)'}, transparent)`,
      }}
      animate={{
        y: [0, -1200],
        opacity: [0, 1, 0],
        scale: [0, 1, 0.5],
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
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm md:text-base text-white/50 mt-2 uppercase tracking-widest font-medium">{label}</div>
    </div>
  );
}

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: i * 0.4,
    x: (i * 37 + 13) % 100,
    size: (i % 3) + 2,
    duration: 8 + (i % 4) * 2,
    isBlue: i % 2 === 0,
  }));

  return (
    <section id="home" ref={ref} className="relative h-screen overflow-hidden">
      {/* Video Background Simulation - Gradient animated bg */}
      <motion.div className="absolute inset-0" style={{ scale }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#050510] via-[#0a0a2e] to-[#150525]" />
        <div className="absolute inset-0 grid-pattern opacity-30" />
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-[#050510]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050510]/80 via-transparent to-[#050510]/80" />
        {/* Animated light streaks */}
        <motion.div
          className="absolute top-1/4 left-0 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-neon-blue/40 to-transparent"
          animate={{ x: ['-100%', '100vw'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear', delay: 1 }}
        />
        <motion.div
          className="absolute top-2/3 right-0 w-[400px] h-[1px] bg-gradient-to-r from-transparent via-neon-purple/40 to-transparent"
          animate={{ x: ['100vw', '-100%'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear', delay: 3 }}
        />
        {/* Radial glow spots */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-[120px]" />
      </motion.div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <FloatingParticle key={p.id} {...p} />
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center h-full px-4"
        style={{ y, opacity }}
      >
        {/* Brand Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="glass px-6 py-2 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
            <span className="text-xs uppercase tracking-[0.3em] text-white/60 font-medium">Premium Fitness Experience</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-center leading-[0.9] tracking-tight"
        >
          <span className="block text-white">Transform</span>
          <span className="block text-white">Your Body.</span>
          <span className="block bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent gradient-animate">
            Elevate Your Life.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 text-lg md:text-xl text-white/40 max-w-2xl text-center leading-relaxed"
        >
          Where cutting-edge technology meets elite training. Experience the future of fitness
          with AI-powered workouts and world-class facilities.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 mt-10"
        >
          <button className="btn-neon px-10 py-4 rounded-full text-sm uppercase tracking-widest">
            Start Your Journey
          </button>
          <button className="btn-outline-neon px-10 py-4 rounded-full text-sm uppercase tracking-widest">
            Explore Studio
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 mt-20"
        >
          <StatCounter value={15000} suffix="+" label="Active Members" />
          <StatCounter value={98} suffix="%" label="Success Rate" />
          <StatCounter value={50} suffix="+" label="Expert Trainers" />
          <StatCounter value={24} suffix="/7" label="Open Hours" />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/30">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <motion.div
            className="w-1 h-2 bg-neon-blue rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}