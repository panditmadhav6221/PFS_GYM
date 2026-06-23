'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'David Park',
    role: 'Tech Executive',
    rating: 5,
    text: 'Precision Fitness completely transformed how I approach training. The AI-powered insights helped me optimize every session. I\'ve never been in better shape at 42.',
    avatar: 'DP',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    name: 'Emma Rodriguez',
    role: 'Marathon Runner',
    rating: 5,
    text: 'The sports science team here is phenomenal. They identified imbalances I never knew I had and built a program that knocked 15 minutes off my marathon time.',
    avatar: 'ER',
    gradient: 'from-purple-500 to-violet-600',
  },
  {
    name: 'James Wu',
    role: 'Entrepreneur',
    rating: 5,
    text: 'This isn\'t just a gym — it\'s a performance center. The recovery protocols, the equipment, the coaching — everything is dialed in to the highest level.',
    avatar: 'JW',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    name: 'Nina Patel',
    role: 'Physiotherapist',
    rating: 5,
    text: 'As a healthcare professional, I\'m incredibly impressed by the evidence-based approach here. Their movement screening and corrective programs are world-class.',
    avatar: 'NP',
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    name: 'Alex Turner',
    role: 'Professional Athlete',
    rating: 5,
    text: 'I\'ve trained at facilities around the world, and Precision Fitness rivals the best sports performance centers I\'ve seen. Truly elite in every way.',
    avatar: 'AT',
    gradient: 'from-orange-500 to-red-600',
  },
];

const blogPosts = [
  {
    title: 'The Science of Progressive Overload: A Complete Guide',
    excerpt: 'Understanding the fundamental principle behind muscle growth and how to implement it with precision.',
    category: 'Training Science',
    date: 'Jun 15, 2026',
    readTime: '8 min read',
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    title: 'AI in Fitness: How Machine Learning is Revolutionizing Training',
    excerpt: 'Exploring how artificial intelligence is creating hyper-personalized workout experiences.',
    category: 'Technology',
    date: 'Jun 10, 2026',
    readTime: '6 min read',
    gradient: 'from-purple-500/20 to-violet-500/20',
  },
  {
    title: 'Recovery Protocols Used by Olympic Athletes',
    excerpt: 'Cryotherapy, compression, and sleep optimization strategies from elite sports science.',
    category: 'Recovery',
    date: 'Jun 5, 2026',
    readTime: '10 min read',
    gradient: 'from-pink-500/20 to-rose-500/20',
  },
];

export default function TestimonialsBlogSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-neon-blue/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        {/* Testimonials */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">Testimonials</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold">
              <span className="text-white">What Our </span>
              <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
                Members Say
              </span>
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto relative">
            <Quote className="absolute -top-4 -left-4 w-16 h-16 text-neon-purple/10 pointer-events-none" />
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-3xl p-8 md:p-12 text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl text-white/80 leading-relaxed font-light italic">
                &ldquo;{testimonials[currentTestimonial].text}&rdquo;
              </blockquote>

              <div className="mt-8 flex items-center justify-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[currentTestimonial].gradient} flex items-center justify-center text-white font-bold text-sm`}>
                  {testimonials[currentTestimonial].avatar}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">{testimonials[currentTestimonial].name}</div>
                  <div className="text-white/40 text-sm">{testimonials[currentTestimonial].role}</div>
                </div>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-white/50" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === currentTestimonial ? 'bg-neon-purple w-6' : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-white/50" />
              </button>
            </div>
          </div>
        </div>

        {/* Blog */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">Knowledge Hub</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold">
              <span className="text-white">Fitness </span>
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Insights
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
              >
                {/* Thumbnail placeholder */}
                <div className={`h-48 bg-gradient-to-br ${post.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 grid-pattern opacity-30" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs bg-black/30 backdrop-blur-md text-white/80 px-3 py-1 rounded-full border border-white/10">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-white/30 mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors duration-300 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-white/40 text-sm mt-3 leading-relaxed">{post.excerpt}</p>
                  <div className="mt-4 text-sm text-neon-blue/70 group-hover:text-neon-blue transition-colors">
                    Read Article →
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}