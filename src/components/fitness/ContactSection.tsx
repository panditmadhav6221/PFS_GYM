'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '', interest: 'general' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: '', email: '', phone: '', message: '', interest: 'general' });
  };

  const contactInfo = [
    { icon: MapPin, label: 'Location', value: '42 Innovation Drive, Tech District, NYC 10001', color: 'text-neon-blue' },
    { icon: Phone, label: 'Phone', value: '+1 (212) 555-0199', color: 'text-neon-purple' },
    { icon: Mail, label: 'Email', value: 'hello@precisionfit.studio', color: 'text-neon-pink' },
    { icon: Clock, label: 'Hours', value: 'Open 24/7 • Staffed 6AM-11PM', color: 'text-emerald-400' },
  ];

  return (
    <section id="contact" className="relative py-32 px-4 overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-neon-blue/3 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-neon-purple/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">Get In Touch</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="text-white">Start Your </span>
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Transformation
            </span>
          </h2>
          <p className="mt-6 text-white/40 max-w-2xl mx-auto text-lg">
            Book a free tour, schedule a consultation, or simply ask us anything.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <info.icon className={`w-5 h-5 ${info.color}`} />
                </div>
                <div>
                  <div className="text-xs text-white/30 uppercase tracking-wider mb-1">{info.label}</div>
                  <div className="text-white/80 text-sm">{info.value}</div>
                </div>
              </motion.div>
            ))}

            {/* Map Placeholder */}
            <div className="glass-card rounded-2xl overflow-hidden h-48 relative">
              <div className="absolute inset-0 grid-pattern opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-purple/5" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-neon-blue/40 mx-auto mb-2" />
                  <div className="text-white/40 text-sm">Interactive Map</div>
                  <div className="text-white/20 text-xs mt-1">42 Innovation Drive, NYC</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8 space-y-5">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-white/40">We&apos;ll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block uppercase tracking-wider">Name</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-neon-blue/50 transition-colors placeholder:text-white/15"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block uppercase tracking-wider">Email</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-neon-blue/50 transition-colors placeholder:text-white/15"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block uppercase tracking-wider">Phone</label>
                      <input
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-neon-blue/50 transition-colors placeholder:text-white/15"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block uppercase tracking-wider">Interest</label>
                      <select
                        value={formState.interest}
                        onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-neon-blue/50 transition-colors appearance-none"
                      >
                        <option value="general" className="bg-[#0a0a1a]">General Inquiry</option>
                        <option value="tour" className="bg-[#0a0a1a]">Book a Tour</option>
                        <option value="membership" className="bg-[#0a0a1a]">Membership Info</option>
                        <option value="pt" className="bg-[#0a0a1a]">Personal Training</option>
                        <option value="corporate" className="bg-[#0a0a1a]">Corporate Plans</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-white/40 mb-1.5 block uppercase tracking-wider">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-neon-blue/50 transition-colors resize-none placeholder:text-white/15"
                      placeholder="Tell us about your fitness goals..."
                    />
                  </div>

                  <button type="submit" className="btn-neon w-full py-4 rounded-xl text-sm uppercase tracking-widest flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}