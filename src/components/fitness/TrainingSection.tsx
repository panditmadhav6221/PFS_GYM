'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Activity, Timer, Heart, TrendingUp, ArrowRight } from 'lucide-react';

const programs = [
  {
    title: 'Strength & Power',
    category: 'Muscle Building',
    description: 'Progressive overload programming with periodization for maximum strength gains and muscle hypertrophy.',
    stats: { duration: '60 min', intensity: 'High', calories: '500-800' },
    icon: Activity,
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    title: 'HIIT Inferno',
    category: 'Fat Burning',
    description: 'High-intensity interval training designed to maximize caloric burn and boost metabolism for hours post-workout.',
    stats: { duration: '45 min', intensity: 'Extreme', calories: '600-900' },
    icon: Flame,
    gradient: 'from-orange-500 to-red-600',
  },
  {
    title: 'Endurance Elite',
    category: 'Cardio Fitness',
    description: 'Structured cardiovascular training programs that build aerobic capacity and endurance performance.',
    stats: { duration: '50 min', intensity: 'Medium', calories: '400-600' },
    icon: Heart,
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    title: 'Athletic Performance',
    category: 'Sports Training',
    description: 'Sport-specific conditioning combining agility, power, speed, and functional movement patterns.',
    stats: { duration: '75 min', intensity: 'High', calories: '550-850' },
    icon: TrendingUp,
    gradient: 'from-purple-500 to-violet-600',
  },
];

function Flame(props: React.SVGProps<SVGSVGElement> & { size?: number }) {
  const { size = 24, ...rest } = props;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...rest}>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
    </svg>
  );
}

const classes = [
  { name: 'Power Yoga', time: '6:00 AM', trainer: 'Sarah Chen', spots: 4, level: 'All Levels' },
  { name: 'CrossFit WOD', time: '7:30 AM', trainer: 'Mike Torres', spots: 2, level: 'Intermediate' },
  { name: 'Spin Revolution', time: '9:00 AM', trainer: 'Lisa Park', spots: 8, level: 'All Levels' },
  { name: 'Boxing Fundamentals', time: '11:00 AM', trainer: 'James Ali', spots: 6, level: 'Beginner' },
  { name: 'Olympic Lifting', time: '1:00 PM', trainer: 'Dmitri Volkov', spots: 3, level: 'Advanced' },
  { name: 'Functional Flow', time: '5:30 PM', trainer: 'Sarah Chen', spots: 10, level: 'All Levels' },
];

export default function TrainingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="training" className="relative py-32 px-4 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-neon-pink/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        {/* Personal Training */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">Personal Training</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold">
              <span className="text-white">Elite </span>
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Programs
              </span>
            </h2>
            <p className="mt-6 text-white/40 max-w-2xl mx-auto text-lg">
              Scientifically designed training protocols led by certified elite coaches.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="glass-card rounded-2xl p-8 group"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${program.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <program.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-xs uppercase tracking-widest text-white/30 font-medium bg-white/5 px-3 py-1 rounded-full">
                    {program.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{program.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-6">{program.description}</p>

                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2 text-white/30">
                    <Timer className="w-4 h-4" />
                    <span className="text-xs">{program.stats.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/30">
                    <Activity className="w-4 h-4" />
                    <span className="text-xs">{program.stats.intensity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/30">
                    <Flame className="w-4 h-4" size={16} />
                    <span className="text-xs">{program.stats.calories}</span>
                  </div>
                </div>

                <button className="flex items-center gap-2 text-sm text-neon-blue hover:gap-3 transition-all duration-300 group/btn">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Group Classes */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">Group Classes</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold">
              <span className="text-white">Today&apos;s </span>
              <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
                Schedule
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="glass-strong rounded-2xl overflow-hidden"
          >
            <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-white/5 text-xs uppercase tracking-widest text-white/30 font-medium">
              <div className="col-span-4 md:col-span-3">Class</div>
              <div className="col-span-3 md:col-span-2 hidden md:block">Time</div>
              <div className="col-span-4 md:col-span-3">Trainer</div>
              <div className="col-span-2 hidden md:block">Level</div>
              <div className="col-span-4 md:col-span-2 text-right">Spots</div>
            </div>
            {classes.map((cls, index) => (
              <motion.div
                key={cls.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors duration-200 group items-center"
              >
                <div className="col-span-4 md:col-span-3">
                  <div className="font-semibold text-white text-sm group-hover:text-neon-blue transition-colors">{cls.name}</div>
                  <div className="text-xs text-white/30 md:hidden mt-1">{cls.time}</div>
                </div>
                <div className="col-span-3 md:col-span-2 hidden md:flex items-center gap-2 text-white/50 text-sm">
                  <Timer className="w-3.5 h-3.5" />
                  {cls.time}
                </div>
                <div className="col-span-4 md:col-span-3 text-white/50 text-sm">{cls.trainer}</div>
                <div className="col-span-2 hidden md:block">
                  <span className="text-xs bg-white/5 text-white/40 px-3 py-1 rounded-full">{cls.level}</span>
                </div>
                <div className="col-span-4 md:col-span-2 text-right">
                  <button className={`text-xs font-medium px-4 py-2 rounded-full transition-all duration-300 ${
                    cls.spots <= 3
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20'
                      : 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20 hover:bg-neon-blue/20'
                  }`}>
                    {cls.spots} left
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}