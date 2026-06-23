'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Dumbbell, Brain, Shield, Zap, Target, Flame } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Training',
    description: 'Our proprietary AI system analyzes your biometrics and creates hyper-personalized workout plans that evolve with your progress.',
    color: 'neon-blue',
  },
  {
    icon: Dumbbell,
    title: 'Olympic-Grade Equipment',
    description: 'Over 500 pieces of state-of-the-art equipment from leading manufacturers, maintained to competition standards daily.',
    color: 'neon-purple',
  },
  {
    icon: Shield,
    title: 'Recovery Science Lab',
    description: 'Cryotherapy, infrared saunas, compression therapy, and sports science recovery protocols designed for peak performance.',
    color: 'neon-pink',
  },
  {
    icon: Zap,
    title: 'Smart Facility',
    description: 'IoT-integrated facility with automated climate control, air quality monitoring, and energy-optimized workout zones.',
    color: 'neon-blue',
  },
  {
    icon: Target,
    title: 'Precision Tracking',
    description: 'Real-time biometric monitoring with wearable integration. Track every rep, every heartbeat, every calorie with clinical accuracy.',
    color: 'neon-purple',
  },
  {
    icon: Flame,
    title: 'Immersive Training Zones',
    description: 'Dedicated zones for HIIT, functional training, strength, yoga, and combat sports with immersive audio-visual environments.',
    color: 'neon-pink',
  },
];

const colorMap: Record<string, { gradient: string; shadow: string; iconBg: string }> = {
  'neon-blue': {
    gradient: 'from-cyan-500/20 to-blue-500/20',
    shadow: '0 0 30px rgba(0,212,255,0.15)',
    iconBg: 'bg-cyan-500/10 border-cyan-500/20',
  },
  'neon-purple': {
    gradient: 'from-purple-500/20 to-violet-500/20',
    shadow: '0 0 30px rgba(168,85,247,0.15)',
    iconBg: 'bg-purple-500/10 border-purple-500/20',
  },
  'neon-pink': {
    gradient: 'from-pink-500/20 to-rose-500/20',
    shadow: '0 0 30px rgba(236,72,153,0.15)',
    iconBg: 'bg-pink-500/10 border-pink-500/20',
  },
};

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-32 px-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-neon-purple/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">About Us</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="text-white">Where </span>
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Technology
            </span>
            <span className="text-white"> Meets</span>
            <br />
            <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          <p className="mt-6 text-white/40 max-w-2xl mx-auto text-lg leading-relaxed">
            Precision Fitness Studio is not just a gym — it&apos;s a biomechanics laboratory
            designed for those who demand perfection in every aspect of their training.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const colors = colorMap[feature.color];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-2xl p-8 group cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-xl ${colors.iconBg} border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 ${feature.color === 'neon-blue' ? 'text-cyan-400' : feature.color === 'neon-purple' ? 'text-purple-400' : 'text-pink-400'}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-white/40 leading-relaxed text-sm">
                  {feature.description}
                </p>
                <div className={`mt-6 h-px bg-gradient-to-r ${colors.gradient}`} />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass-card inline-block rounded-2xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                12+
              </div>
              <div className="text-left">
                <div className="text-white font-semibold text-lg">Years of Excellence</div>
                <div className="text-white/40 mt-1">Serving elite athletes and fitness enthusiasts across 3 continents</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}