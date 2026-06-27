'use client';

import { useState, useRef, useEffect } from 'react';
import Navigation from '@/components/fitness/Navigation';
import Footer from '@/components/fitness/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Award, Calendar, Shield, ChevronsLeftRight, ArrowRight, User } from 'lucide-react';
import Link from 'next/link';

const transformationsData = [
  {
    name: 'Alex Rivera',
    age: 32,
    goal: 'Fat Loss',
    duration: '6 Months',
    before: { weight: 98, bodyFat: 28, muscle: 32, bench: 80 },
    after: { weight: 78, bodyFat: 12, muscle: 45, bench: 110 },
    summary: 'Alex dropped 20kg of fat while increasing skeletal muscle by 13% using our high-intensity conditioning splits.',
    quote: "The bio-tracking app completely shifted my perspective. I finally understood exactly how progressive overload and protein ratios directly impact my composition change timeline.",
    color: 'brand-orange',
    beforeVisual: 'bg-zinc-800 border-zinc-700 text-zinc-500',
    afterVisual: 'bg-gradient-to-br from-brand-orange/20 to-brand-gold/10 border-brand-orange text-brand-orange',
  },
  {
    name: 'Sarah Mitchell',
    age: 28,
    goal: 'Muscle Gain',
    duration: '8 Months',
    before: { weight: 72, bodyFat: 32, muscle: 28, bench: 45 },
    after: { weight: 58, bodyFat: 18, muscle: 38, bench: 75 },
    summary: 'Sarah reshaped her silhouette and expanded her strength limits via periodic kinetic load splits.',
    quote: "Precision Fitness's staff tailored my recovery cryotherapy. I went from constant post-workout muscle soreness to recovering in under 24 hours.",
    color: 'brand-gold',
    beforeVisual: 'bg-zinc-800 border-zinc-700 text-zinc-500',
    afterVisual: 'bg-gradient-to-br from-brand-gold/20 to-brand-orange/10 border-brand-gold text-brand-gold',
  },
  {
    name: 'Marcus Chen',
    age: 45,
    goal: 'Strength',
    duration: '12 Months',
    before: { weight: 110, bodyFat: 35, muscle: 30, bench: 90 },
    after: { weight: 82, bodyFat: 14, muscle: 48, bench: 140 },
    summary: 'Marcus reversed chronic joint fatigue parameters and achieved an elite level coefficient on squats and bench presses.',
    quote: "I thought chronic shoulder pain was a permanent fixture of my weightlifting routine. Dr. Park adjusted my rotational mechanics and designed a mobility build that saved my training longevity.",
    color: 'brand-orange',
    beforeVisual: 'bg-zinc-800 border-zinc-700 text-zinc-500',
    afterVisual: 'bg-gradient-to-br from-brand-orange/20 to-brand-gold/10 border-brand-orange text-brand-orange',
  },
];

export default function TransformationsPage() {
  const [selectedGoal, setSelectedGoal] = useState<string>('All');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  
  // Before/After slider control states
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const activeData = transformationsData[activeTestimonial];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const filteredTestimonials = transformationsData.filter((t) => selectedGoal === 'All' || t.goal === selectedGoal);

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] overflow-x-hidden">
      <Navigation />

      <main className="pt-32 pb-24">
        {/* Intro */}
        <section className="px-4 max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Success Stories</span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              METRICS OF CHANGE
            </h1>
            <p className="text-white/50 text-sm md:text-lg leading-relaxed font-medium">
              We focus on measurable, structural metrics. Explore how our members systematically optimize body composition parameters and scale strength thresholds.
            </p>
          </div>

          {/* Dynamic Before/After Comparison Card */}
          <div className="glass-card rounded-3xl p-6 md:p-10 border border-white/5 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-br from-white/[0.01] to-transparent">
            
            {/* Slider Column */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="text-center mb-4 lg:hidden">
                <span className="text-[10px] uppercase font-bold text-white/30 tracking-wider">Interactive Visualization</span>
                <p className="text-[11px] text-brand-orange">Drag handle to compare</p>
              </div>

              <div
                ref={containerRef}
                className="w-full aspect-[4/3] rounded-2xl bg-zinc-950 border border-white/10 relative overflow-hidden select-none cursor-ew-resize"
                onMouseDown={() => setIsDragging(true)}
                onTouchStart={() => setIsDragging(true)}
              >
                {/* Before Screen */}
                <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center p-8">
                  <div className="text-center space-y-2">
                    <span className="text-[9px] uppercase font-black tracking-widest text-white/30 px-3 py-1 bg-white/5 rounded">Alex (Before)</span>
                    <h4 className="text-4xl md:text-5xl font-black text-white/20">28% BF</h4>
                    <p className="text-[10px] text-white/20 uppercase tracking-wider font-bold">98 kg Weight</p>
                  </div>
                </div>

                {/* After Screen (Clipped) */}
                <div
                  className="absolute inset-0 bg-[#0c0c0e] flex items-center justify-center p-8 transition-all overflow-hidden"
                  style={{ width: `${sliderPos}%` }}
                >
                  <div className="absolute inset-0 w-[420px] md:w-[480px] bg-gradient-to-tr from-brand-orange/15 to-transparent flex items-center justify-center p-8">
                    <div className="text-center space-y-2 min-w-[250px]">
                      <span className="text-[9px] uppercase font-black tracking-widest text-brand-orange px-3 py-1 bg-brand-orange/10 border border-brand-orange/20 rounded">Alex (After 12w)</span>
                      <h4 className="text-4xl md:text-5xl font-black text-brand-orange">12% BF</h4>
                      <p className="text-[10px] text-brand-orange uppercase tracking-wider font-bold">78 kg Weight</p>
                    </div>
                  </div>
                </div>

                {/* Sliding Bar Divider */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-brand-orange z-10"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-brand-orange border-4 border-black flex items-center justify-center shadow-lg shadow-black/80">
                    <ChevronsLeftRight className="w-3.5 h-3.5 text-black stroke-[3]" />
                  </div>
                </div>
              </div>
              <div className="hidden lg:block text-center mt-4">
                <span className="text-[10px] uppercase font-black text-white/30 tracking-wider">Drag standard handle to slice Before/After</span>
              </div>
            </div>

            {/* Metrics Details Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="text-[9px] uppercase font-black text-brand-orange tracking-widest bg-brand-orange/15 px-3 py-1 border border-brand-orange/20 rounded-full inline-block">Featured Shift</span>
                <h3 className="text-2xl font-black uppercase text-white tracking-wide">Alex Rivera</h3>
                <p className="text-xs text-white/40 font-semibold">Age 32 • Goal: {activeData.goal} • Timeframe: {activeData.duration}</p>
              </div>

              <p className="text-xs md:text-sm text-white/60 leading-relaxed italic">
                "{activeData.quote}"
              </p>

              {/* Composition Matrix */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 text-xs">
                <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4 space-y-1">
                  <span className="text-[9px] text-white/30 uppercase font-bold block">Body Fat Metric</span>
                  <div className="flex items-baseline gap-1 text-white font-bold">
                    <span className="text-white/40 line-through">28%</span>
                    <span className="text-brand-orange text-lg">12%</span>
                    <span className="text-[9px] text-green-400 font-black">(-16%)</span>
                  </div>
                </div>

                <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4 space-y-1">
                  <span className="text-[9px] text-white/30 uppercase font-bold block">Muscle Mass Ratio</span>
                  <div className="flex items-baseline gap-1 text-white font-bold">
                    <span className="text-white/40 line-through">32%</span>
                    <span className="text-brand-gold text-lg">45%</span>
                    <span className="text-[9px] text-green-400 font-black">(+13%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Member Directory Gallery */}
        <section className="py-24 px-4 bg-[#0a0a0d] border-y border-white/5 mt-24">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4 max-w-xl">
                <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Success Matrix</span>
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
                  MORE SUCCESS DIRECTORIES
                </h2>
              </div>
              <div className="flex gap-2">
                {['All', 'Fat Loss', 'Muscle Gain', 'Strength'].map((goal) => (
                  <button
                    key={goal}
                    onClick={() => setSelectedGoal(goal)}
                    className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-wider transition-all ${
                      selectedGoal === goal
                        ? 'bg-brand-orange text-black font-extrabold shadow-lg shadow-brand-orange/15'
                        : 'bg-white/5 hover:bg-white/10 text-white/50 border border-white/5'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredTestimonials.map((t, idx) => (
                <div key={t.name} className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between min-h-[300px]">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                          <User className="w-4 h-4 text-brand-orange" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white text-sm uppercase tracking-wide">{t.name}</h4>
                          <span className="text-[9px] text-white/40">Goal: {t.goal}</span>
                        </div>
                      </div>
                      <span className="text-[10px] uppercase font-bold text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded">
                        {t.duration}
                      </span>
                    </div>

                    <p className="text-xs text-white/50 leading-relaxed">{t.summary}</p>
                  </div>

                  <div className="pt-6 border-t border-white/5 space-y-4 text-xs">
                    <div className="flex justify-between text-[10px] uppercase text-white/30 font-bold">
                      <span>Variable</span>
                      <span>Before → After</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-white/40">Weight (kg)</span>
                        <span className="text-white font-semibold">{t.before.weight} → {t.after.weight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/40">Body Fat %</span>
                        <span className="text-brand-orange font-semibold">{t.before.bodyFat}% → {t.after.bodyFat}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/40">Bench Press Max</span>
                        <span className="text-brand-gold font-semibold">{t.before.bench}kg → {t.after.bench}kg</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic CTA */}
        <section className="px-4 max-w-7xl mx-auto pt-24">
          <div className="glass rounded-3xl p-8 md:p-12 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden bg-gradient-to-br from-white/[0.01] to-transparent">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <span className="text-[10px] uppercase font-black text-brand-orange tracking-widest">Start Phase</span>
              <h2 className="text-2xl md:text-4xl font-black text-white uppercase leading-none">Ready to start your metrics phase?</h2>
              <p className="text-xs text-white/50 leading-relaxed">
                Connect with our certified personal trainers, align composition measurements, and set up your performance targets.
              </p>
            </div>
            <Link href="/membership" className="btn-neon px-8 py-4 rounded-full text-xs uppercase tracking-widest font-black whitespace-nowrap">
              Begin Journey
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
