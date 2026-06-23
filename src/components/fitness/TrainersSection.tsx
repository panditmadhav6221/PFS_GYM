'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Instagram, Award, Dumbbell, Star } from 'lucide-react';

const trainers = [
  {
    name: 'Sarah Chen',
    role: 'Strength & Conditioning',
    certifications: ['NSCA-CSCS', 'FMS Level 2', 'PrecisionFit AI'],
    experience: '12 years',
    clients: '500+',
    specialty: 'Olympic Weightlifting',
    initials: 'SC',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    name: 'Mike Torres',
    role: 'HIIT & Functional Training',
    certifications: ['ACE-CPT', 'CrossFit L3', 'TRX Certified'],
    experience: '8 years',
    clients: '800+',
    specialty: 'High-Intensity Training',
    initials: 'MT',
    gradient: 'from-purple-500 to-violet-600',
  },
  {
    name: 'Dr. Lisa Park',
    role: 'Sports Science & Recovery',
    certifications: ['PhD Sports Sci', 'CSCS', 'FRC Mobility'],
    experience: '15 years',
    clients: '300+',
    specialty: 'Injury Rehabilitation',
    initials: 'LP',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    name: 'James Ali',
    role: 'Combat & Boxing',
    certifications: ['USA Boxing', 'ACE-CPT', 'PrecisionFit AI'],
    experience: '10 years',
    clients: '600+',
    specialty: 'Boxing & MMA Conditioning',
    initials: 'JA',
    gradient: 'from-orange-500 to-red-600',
  },
];

export default function TrainersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="trainers" className="relative py-32 px-4 overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-neon-purple/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">Our Team</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="text-white">Meet Your </span>
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Coaches
            </span>
          </h2>
          <p className="mt-6 text-white/40 max-w-2xl mx-auto text-lg">
            World-class coaches with decades of combined experience in elite athletic performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              {/* Avatar Area */}
              <div className="relative h-48 bg-gradient-to-br from-white/[0.02] to-transparent flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050510]" />
                <motion.div
                  className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${trainer.gradient} flex items-center justify-center text-white text-2xl font-bold shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}
                  whileHover={{ y: -4 }}
                >
                  {trainer.initials}
                </motion.div>
                {/* Hover social link */}
                <motion.div
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <div className="w-9 h-9 rounded-full glass flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                    <Instagram className="w-4 h-4 text-white/60" />
                  </div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors duration-300">
                  {trainer.name}
                </h3>
                <p className="text-neon-blue/60 text-sm mt-1">{trainer.role}</p>

                <div className="flex items-center gap-4 mt-4 text-xs text-white/30">
                  <span className="flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    {trainer.experience}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" />
                    {trainer.clients}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {trainer.certifications.slice(0, 2).map((cert) => (
                    <span key={cert} className="text-[10px] bg-white/5 text-white/40 px-2 py-1 rounded-md">
                      {cert}
                    </span>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2 text-xs text-white/30">
                    <Dumbbell className="w-3.5 h-3.5" />
                    <span>{trainer.specialty}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}