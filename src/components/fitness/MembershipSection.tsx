'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Check, Crown, Zap, Star } from 'lucide-react';

const plans = [
  {
    name: 'Essential',
    icon: Zap,
    price: '79',
    period: '/month',
    description: 'Perfect for self-driven fitness enthusiasts who want premium access.',
    features: [
      'Full gym access 24/7',
      'Basic AI workout suggestions',
      'Locker room & showers',
      'Group classes (5/week)',
      'Fitness assessment monthly',
      'Mobile app access',
    ],
    color: 'cyan',
    popular: false,
  },
  {
    name: 'Precision Pro',
    icon: Star,
    price: '149',
    period: '/month',
    description: 'The complete precision experience with AI-powered personalization.',
    features: [
      'Everything in Essential',
      'AI-personalized workout plans',
      '4 personal training sessions',
      'Unlimited group classes',
      'Body composition scanning',
      'Recovery zone access',
      'Nutrition guidance',
      'Wearable integration',
    ],
    color: 'purple',
    popular: true,
  },
  {
    name: 'Elite',
    icon: Crown,
    price: '299',
    period: '/month',
    description: 'The ultimate membership for those who demand nothing but the best.',
    features: [
      'Everything in Pro',
      'Unlimited personal training',
      'Private locker & towel service',
      'Sports science lab access',
      'Cryotherapy & sauna unlimited',
      'VIP lounge & smoothie bar',
      'Monthly nutrition planning',
      'Guest passes (4/month)',
      'Priority class booking',
      'Dedicated account manager',
    ],
    color: 'pink',
    popular: false,
  },
];

export default function MembershipSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);

  const colorStyles: Record<string, { border: string; glow: string; icon: string; price: string; tag: string }> = {
    cyan: {
      border: 'border-cyan-500/30',
      glow: '0 0 40px rgba(0,212,255,0.1)',
      icon: 'text-cyan-400',
      price: 'from-cyan-400 to-blue-400',
      tag: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
    },
    purple: {
      border: 'border-purple-500/30',
      glow: '0 0 40px rgba(168,85,247,0.15), 0 0 80px rgba(0,212,255,0.05)',
      icon: 'text-purple-400',
      price: 'from-purple-400 to-violet-400',
      tag: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
    },
    pink: {
      border: 'border-pink-500/30',
      glow: '0 0 40px rgba(236,72,153,0.1)',
      icon: 'text-pink-400',
      price: 'from-pink-400 to-rose-400',
      tag: 'bg-pink-500/10 border-pink-500/30 text-pink-400',
    },
  };

  return (
    <section id="membership" className="relative py-32 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-neon-blue/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">Membership</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="text-white">Choose Your </span>
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Precision
            </span>
          </h2>
          <p className="mt-6 text-white/40 max-w-2xl mx-auto text-lg">
            Flexible plans designed for every level of commitment. Upgrade or downgrade anytime.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, index) => {
            const styles = colorStyles[plan.color];
            const isHovered = hoveredPlan === index;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                onMouseEnter={() => setHoveredPlan(index)}
                onMouseLeave={() => setHoveredPlan(null)}
                className={`relative rounded-3xl p-[1px] transition-all duration-500 ${
                  plan.popular ? 'bg-gradient-to-b from-neon-blue/40 via-neon-purple/40 to-neon-pink/40' : 'bg-white/5'
                } ${plan.popular && isHovered ? 'scale-[1.02]' : ''}`}
                style={{ boxShadow: isHovered ? styles.glow : 'none' }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <span className={`${styles.tag} border px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-bold`}>
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`relative rounded-3xl p-8 h-full ${
                  plan.popular
                    ? 'bg-gradient-to-b from-[#0d0d2b]/90 to-[#050510]/95'
                    : 'bg-[#080818]/80'
                }`}>
                  {/* Icon */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-12 h-12 rounded-xl glass flex items-center justify-center ${styles.icon}`}>
                      <plan.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-white/40 text-lg">$</span>
                      <span className={`text-5xl font-bold bg-gradient-to-r ${styles.price} bg-clip-text text-transparent`}>
                        {plan.price}
                      </span>
                    </div>
                    <span className="text-white/30 text-sm">{plan.period}</span>
                  </div>

                  <p className="text-white/40 text-sm mb-8 leading-relaxed">{plan.description}</p>

                  {/* Features */}
                  <ul className="space-y-3 mb-10">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${styles.icon}`} />
                        <span className="text-white/60 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button className={`w-full py-4 rounded-xl font-semibold text-sm uppercase tracking-widest transition-all duration-300 ${
                    plan.popular
                      ? 'btn-neon'
                      : 'btn-outline-neon'
                  }`}>
                    Get Started
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center text-white/20 text-sm mt-12"
        >
          All plans include a 7-day free trial. No credit card required. Cancel anytime.
        </motion.p>
      </div>
    </section>
  );
}