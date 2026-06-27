'use client';

import { useState } from 'react';
import Navigation from '@/components/fitness/Navigation';
import Footer from '@/components/fitness/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Activity, Heart, Flame, Shield, Award, Users, Search } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';

const categories = ['All', 'Strength', 'Conditioning', 'Mobility & Yoga', 'Combat'];

const programsData = [
  {
    title: 'Metabolic HIIT',
    category: 'Conditioning',
    description: 'High-intensity conditioning intervals designed to maximize absolute calorie output and keep your metabolism elevated for up to 36 hours post-workout.',
    stats: { duration: '45 min', intensity: 'Vigorous', calories: '750-900' },
    level: 'Intermediate',
    equipment: 'Kettlebells, Skierg, Rowers',
    icon: Flame,
    color: 'brand-orange',
  },
  {
    title: 'Kinetic Hypertrophy',
    category: 'Strength',
    description: 'Scientific programming focusing on maximizing mechanical tension, progress overload vectors, dynamic volume structures, and compound lifts.',
    stats: { duration: '60 min', intensity: 'High', calories: '500-650' },
    level: 'Advanced',
    equipment: 'Olympic Barbells, Dumbbells, Cables',
    icon: Activity,
    color: 'brand-gold',
  },
  {
    title: 'Olympic Weightlifting',
    category: 'Strength',
    description: 'Master the clean & jerk and the snatch. Led by competitive lifting experts, emphasizing bar path accuracy, speed variables, and joint stabilization.',
    stats: { duration: '75 min', intensity: 'Very High', calories: '600-800' },
    level: 'Advanced',
    equipment: 'Competition Plates, Squat Racks',
    icon: Award,
    color: 'brand-orange',
  },
  {
    title: 'Endurance Build',
    category: 'Conditioning',
    description: 'Build your cardiovascular baseline. Focus on steady-state intervals, aerobic threshold development, and lactic threshold expansion.',
    stats: { duration: '50 min', intensity: 'Medium', calories: '450-600' },
    level: 'Beginner/Intermediate',
    equipment: 'Treadmills, Air Bikes',
    icon: Heart,
    color: 'brand-gold',
  },
  {
    title: 'Athletic Agility',
    category: 'Combat',
    description: 'High-velocity footwork, deceleration control metrics, and power shifts. Designed for competitive athletes and combat sports performance.',
    stats: { duration: '60 min', intensity: 'High', calories: '650-800' },
    level: 'Intermediate/Advanced',
    equipment: 'Ladders, Hurdles, Medicine Balls',
    icon: Users,
    color: 'brand-orange',
  },
  {
    title: 'Kinetic Mobility & Flow',
    category: 'Mobility & Yoga',
    description: 'Restore your skeletal alignment. Deep myofascial release, joint flossing techniques, active stretching, and parasympathetic nervous activation.',
    stats: { duration: '55 min', intensity: 'Low', calories: '200-300' },
    level: 'All Levels',
    equipment: 'Bands, Foam Rollers, Mats',
    icon: Shield,
    color: 'brand-gold',
  },
];

const initialClasses = [
  { name: 'Olympic Weightlifting Class', time: '6:00 AM', trainer: 'Sarah Chen', spots: 3, level: 'Advanced' },
  { name: 'Metabolic HIIT Inferno', time: '7:30 AM', trainer: 'Mike Torres', spots: 2, level: 'Intermediate' },
  { name: 'Kinetic Hypertrophy Split', time: '9:00 AM', trainer: 'Lisa Park', spots: 8, level: 'Advanced' },
  { name: 'Boxing Fundamentals', time: '11:00 AM', trainer: 'James Ali', spots: 6, level: 'Beginner' },
  { name: 'Endurance Build Workout', time: '1:00 PM', trainer: 'Mike Torres', spots: 0, level: 'All Levels' },
  { name: 'Kinetic Mobility & Flow', time: '5:30 PM', trainer: 'Sarah Chen', spots: 12, level: 'All Levels' },
];

export default function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookedClasses, setBookedClasses] = useState<string[]>([]);
  const [bookingStatus, setBookingStatus] = useState<string | null>(null);

  const filteredPrograms = programsData.filter((program) => {
    const matchesCategory = selectedCategory === 'All' || program.category === selectedCategory;
    const matchesSearch = program.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          program.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBooking = (className: string) => {
    if (bookedClasses.includes(className)) return;
    setBookingStatus('processing');
    setTimeout(() => {
      setBookedClasses([...bookedClasses, className]);
      setBookingStatus('success');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] overflow-x-hidden">
      <Navigation />

      <main className="pt-32 pb-24">
        {/* Intro */}
        <section className="px-4 max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Training Programs</span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              ENGINEERED CLASSES
            </h1>
            <p className="text-white/50 text-sm md:text-lg leading-relaxed font-medium">
              We design each workout to enforce specific adaptations. Use our filters below to explore personal conditioning, hypertrophy splits, and scientific recovery classes.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between pt-6 border-b border-white/5 pb-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                    selectedCategory === cat
                      ? 'bg-brand-orange text-black font-extrabold shadow-lg shadow-brand-orange/15'
                      : 'bg-white/5 hover:bg-white/10 text-white/50 hover:text-white border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-white/30" />
              <input
                type="text"
                placeholder="Search programs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/5 rounded-full pl-12 pr-6 py-3 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-brand-orange/40 focus:ring-1 focus:ring-brand-orange/40 transition-all font-semibold"
              />
            </div>
          </div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
            <AnimatePresence mode="popLayout">
              {filteredPrograms.map((program) => {
                const IconComponent = program.icon;
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    key={program.title}
                    className="glass-card rounded-2xl p-8 border border-white/5 flex flex-col justify-between min-h-[360px]"
                  >
                    <div className="space-y-6">
                      <div className="flex items-start justify-between">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 text-brand-orange`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] uppercase font-bold text-white/30 bg-white/5 px-3 py-1 rounded-full">
                          {program.category}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl font-black uppercase text-white tracking-wide">{program.title}</h3>
                        <p className="text-xs text-white/40 leading-relaxed">{program.description}</p>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/5 space-y-4">
                      <div className="grid grid-cols-3 gap-2 text-[10px] uppercase font-bold text-white/30">
                        <div>
                          <span className="block text-[8px] text-white/20">Duration</span>
                          <span className="text-white/70">{program.stats.duration}</span>
                        </div>
                        <div>
                          <span className="block text-[8px] text-white/20">Intensity</span>
                          <span className="text-white/70">{program.stats.intensity}</span>
                        </div>
                        <div>
                          <span className="block text-[8px] text-white/20">Burn Est.</span>
                          <span className="text-brand-orange">{program.stats.calories}</span>
                        </div>
                      </div>

                      <div className="text-[10px] text-white/50 leading-none">
                        Equipment: <strong className="text-white">{program.equipment}</strong>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </section>

        {/* Live Daily Schedule */}
        <section className="py-24 px-4 bg-[#0a0a0d] border-y border-white/5 mt-24">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="text-center space-y-4 max-w-xl mx-auto">
              <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Daily Schedule</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
                TODAY'S CLASSES
              </h2>
              <p className="text-white/40 text-xs md:text-sm">
                Reserve your slot immediately. Biometric validation triggers 10 mins prior to start.
              </p>
            </div>

            <div className="glass-strong rounded-2xl overflow-hidden border border-white/5">
              {/* Header */}
              <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-white/5 text-[10px] uppercase font-black text-white/30 tracking-widest">
                <div className="col-span-4 md:col-span-3">Class Name</div>
                <div className="col-span-3 md:col-span-2 hidden md:block">Time Slot</div>
                <div className="col-span-4 md:col-span-3">Instructor</div>
                <div className="col-span-2 hidden md:block">Level</div>
                <div className="col-span-4 md:col-span-2 text-right">Reservation</div>
              </div>

              {/* Rows */}
              {initialClasses.map((cls) => {
                const isBooked = bookedClasses.includes(cls.name);
                const isFull = cls.spots === 0;

                return (
                  <div
                    key={cls.name}
                    className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-white/[0.03] hover:bg-white/[0.01] transition-colors items-center last:border-0"
                  >
                    <div className="col-span-4 md:col-span-3">
                      <h4 className="font-bold text-white text-xs md:text-sm uppercase tracking-wide">{cls.name}</h4>
                      <p className="text-[10px] text-white/30 md:hidden mt-0.5">{cls.time}</p>
                    </div>

                    <div className="col-span-3 md:col-span-2 hidden md:flex items-center gap-1.5 text-white/50 text-xs font-semibold">
                      <Timer className="w-3.5 h-3.5 text-brand-orange" />
                      {cls.time}
                    </div>

                    <div className="col-span-4 md:col-span-3 text-white/50 text-xs font-semibold">{cls.trainer}</div>

                    <div className="col-span-2 hidden md:block">
                      <span className="text-[9px] uppercase font-bold bg-white/5 text-white/40 px-2.5 py-1 rounded">
                        {cls.level}
                      </span>
                    </div>

                    <div className="col-span-4 md:col-span-2 text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <button
                            disabled={isFull || isBooked}
                            className={`text-[10px] font-black uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 ${
                              isBooked
                                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                : isFull
                                ? 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed'
                                : 'bg-brand-orange/10 text-brand-orange border border-brand-orange/20 hover:bg-brand-orange/25'
                            }`}
                          >
                            {isBooked ? 'Reserved' : isFull ? 'Full List' : `${cls.spots} slots`}
                          </button>
                        </DialogTrigger>
                        <DialogContent className="bg-[#0c0c0e] border border-white/10 text-[#f4f4f5] max-w-sm rounded-2xl">
                          <DialogHeader className="space-y-3">
                            <DialogTitle className="text-lg font-black uppercase text-white tracking-wide">
                              Confirm Class Booking
                            </DialogTitle>
                            <DialogDescription className="text-xs text-white/40 leading-relaxed">
                              You are requesting a slot in <strong className="text-white">{cls.name}</strong> at <strong className="text-white">{cls.time}</strong>.
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4 pt-4 border-t border-white/5 text-xs">
                            <div className="flex justify-between">
                              <span className="text-white/40">Instructor:</span>
                              <span className="font-bold text-white">{cls.trainer}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/40">Level required:</span>
                              <span className="font-bold text-white uppercase">{cls.level}</span>
                            </div>
                          </div>

                          <div className="pt-6">
                            <button
                              onClick={() => handleBooking(cls.name)}
                              className="btn-neon w-full py-3.5 rounded-xl text-xs uppercase tracking-widest font-black"
                            >
                              {bookingStatus === 'processing'
                                ? 'Processing Biometrics...'
                                : isBooked
                                ? 'Booking Confirmed'
                                : 'Confirm Reservation'}
                            </button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
