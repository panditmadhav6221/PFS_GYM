'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { TrendingUp, Award, Calendar } from 'lucide-react';

const transformations = [
  {
    name: 'Alex Rivera',
    age: 32,
    duration: '6 months',
    before: { weight: '98 kg', bodyFat: '28%', muscle: '32%' },
    after: { weight: '78 kg', bodyFat: '12%', muscle: '45%' },
    image: '🏋️',
    color: 'cyan',
  },
  {
    name: 'Sarah Mitchell',
    age: 28,
    duration: '8 months',
    before: { weight: '72 kg', bodyFat: '32%', muscle: '28%' },
    after: { weight: '58 kg', bodyFat: '18%', muscle: '38%' },
    image: '💪',
    color: 'purple',
  },
  {
    name: 'Marcus Chen',
    age: 45,
    duration: '12 months',
    before: { weight: '110 kg', bodyFat: '35%', muscle: '30%' },
    after: { weight: '82 kg', bodyFat: '14%', muscle: '48%' },
    image: '⚡',
    color: 'pink',
  },
];

function ComparisonBar({ label, before, after, color }: { label: string; before: string; after: string; color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const beforeVal = parseInt(before);
  const afterVal = parseInt(after);
  const maxVal = Math.max(beforeVal, afterVal);

  const colorClasses: Record<string, string> = {
    cyan: 'from-cyan-500/60 to-cyan-400/30',
    purple: 'from-purple-500/60 to-purple-400/30',
    pink: 'from-pink-500/60 to-pink-400/30',
  };

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-xs">
        <span className="text-white/30 uppercase tracking-wider">{label}</span>
        <span className="text-white/50">{before} → <span className={color === 'cyan' ? 'text-cyan-400' : color === 'purple' ? 'text-purple-400' : 'text-pink-400'}>{after}</span></span>
      </div>
      <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${(beforeVal / maxVal) * 100}%` } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute left-0 top-0 h-full bg-white/10 rounded-full"
        />
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${(afterVal / maxVal) * 100}%` } : {}}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className={`absolute left-0 top-0 h-full bg-gradient-to-r ${colorClasses[color]} rounded-full`}
        />
      </div>
    </div>
  );
}

export default function TransformationsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="transformations" className="relative py-32 px-4 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-neon-blue/3 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-neon-purple/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-pink" />
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">Transformations</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="text-white">Real </span>
            <span className="bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text text-transparent">
              Results
            </span>
          </h2>
          <p className="mt-6 text-white/40 max-w-2xl mx-auto text-lg">
            Every transformation is a story of dedication, science, and precision coaching.
          </p>
        </motion.div>

        {/* Tab Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center gap-4 mb-12"
        >
          {transformations.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all duration-300 ${
                activeTab === i ? 'glass-strong border-neon-blue/30' : 'hover:bg-white/5'
              }`}
            >
              <div className="text-2xl">{t.image}</div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-xs text-white/30">{t.duration}</div>
              </div>
            </button>
          ))}
        </motion.div>

        {/* Active Transformation Card */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-8 md:p-12 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Left - Visual */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="text-7xl">{transformations[activeTab].image}</div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{transformations[activeTab].name}</h3>
                  <p className="text-white/40 text-sm">Age {transformations[activeTab].age} • {transformations[activeTab].duration} program</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="glass rounded-xl p-4 text-center">
                  <TrendingUp className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {parseInt(transformations[activeTab].before.weight) - parseInt(transformations[activeTab].after.weight)} kg
                  </div>
                  <div className="text-xs text-white/30 mt-1">Lost</div>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                  <Award className="w-5 h-5 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {parseInt(transformations[activeTab].before.bodyFat) - parseInt(transformations[activeTab].after.bodyFat)}%
                  </div>
                  <div className="text-xs text-white/30 mt-1">Body Fat</div>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                  <Calendar className="w-5 h-5 text-pink-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {parseInt(transformations[activeTab].after.muscle) - parseInt(transformations[activeTab].before.muscle)}%
                  </div>
                  <div className="text-xs text-white/30 mt-1">Muscle Gain</div>
                </div>
              </div>
            </div>

            {/* Right - Comparison Charts */}
            <div className="space-y-6">
              <ComparisonBar
                label="Weight (kg)"
                before={transformations[activeTab].before.weight}
                after={transformations[activeTab].after.weight}
                color={transformations[activeTab].color}
              />
              <ComparisonBar
                label="Body Fat (%)"
                before={transformations[activeTab].before.bodyFat}
                after={transformations[activeTab].after.bodyFat}
                color={transformations[activeTab].color}
              />
              <ComparisonBar
                label="Muscle Mass (%)"
                before={transformations[activeTab].before.muscle}
                after={transformations[activeTab].after.muscle}
                color={transformations[activeTab].color}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}