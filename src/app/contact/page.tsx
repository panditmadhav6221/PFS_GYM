'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/fitness/Navigation';
import Footer from '@/components/fitness/Footer';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Shield, CheckCircle2, ChevronRight } from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', goal: 'general', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [localTimeStr, setLocalTimeStr] = useState('');

  // Live status updater based on hour check (Open 5:00 AM to 11:00 PM)
  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      const isOpen = hour >= 5 && hour < 23;
      setIsOpenNow(isOpen);

      const options: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
      setLocalTimeStr(now.toLocaleTimeString([], options));
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required parameters.';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required parameters.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Enter a valid email target.';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message content is required.';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', goal: 'general', message: '' });
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] overflow-x-hidden">
      <Navigation />

      <main className="pt-32 pb-24">
        <section className="px-4 max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Concierge Service</span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              GET IN TOUCH
            </h1>
            <p className="text-white/50 text-sm md:text-lg leading-relaxed font-medium">
              Submit your inquiry variables directly to the studio office. Schedule facility tours or request personal trainer details below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6 items-start">
            
            {/* Information Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
                <div className="flex items-center gap-3">
                  <span className={`w-3.5 h-3.5 rounded-full ${isOpenNow ? 'bg-green-500 animate-pulse' : 'bg-brand-orange'} flex-shrink-0`} />
                  <div>
                    <h4 className="text-xs uppercase font-black text-white tracking-widest">
                      {isOpenNow ? 'Club Open Now' : 'Club Floor Closed'}
                    </h4>
                    <p className="text-[10px] text-white/30 uppercase font-semibold">Your Local Time: {localTimeStr}</p>
                  </div>
                </div>

                <p className="text-xs text-white/40 leading-relaxed">
                  {isOpenNow
                    ? 'Concierge desk is fully active. Visitor logs and tour entries are open for walk-ins.'
                    : 'Physical front desk is offline. Registered members can scan RF cards at side entrance for autonomous access.'}
                </p>
              </div>

              {/* Coordinates List */}
              <div className="space-y-6 text-xs font-semibold">
                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-brand-orange flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase font-black text-white/30 tracking-wider block">Physical Location</span>
                    <p className="text-white">742 Performance Way, Suite 100</p>
                    <p className="text-white/50">Metro District, NY 10001</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-brand-gold flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase font-black text-white/30 tracking-wider block">Voice Concierge</span>
                    <p className="text-white">+1 (800) 555-KNTK</p>
                    <p className="text-white/50">Mon-Fri • 8:00 AM - 8:00 PM</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-brand-orange flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase font-black text-white/30 tracking-wider block">Digital Inquiries</span>
                    <p className="text-white">concierge@precisionfit.com</p>
                    <p className="text-white/50">Average response index: 2 hours</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-brand-gold flex-shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase font-black text-white/30 tracking-wider block">Access Hours</span>
                    <p className="text-white">General Access: 5:00 AM - 11:00 PM</p>
                    <p className="text-white/50">Autonomous VIP Floor: 24 / 7 / 365</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7 glass-card rounded-3xl p-8 border border-white/5">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-[350px] flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-lg font-black uppercase text-white tracking-wide">Inquiry Submitted</h3>
                  <p className="text-xs text-white/40 max-w-xs leading-relaxed">
                    We registered your parameters. The concierge team will follow up via email within 2 operational hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-white/40 uppercase font-black tracking-wider">Full Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full bg-white/5 border rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-brand-orange/40 font-semibold ${
                          errors.name ? 'border-red-500/40' : 'border-white/5'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="text-[9px] text-red-400 font-bold block">{errors.name}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-white/40 uppercase font-black tracking-wider">Email Address</label>
                      <input
                        type="text"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full bg-white/5 border rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-brand-orange/40 font-semibold ${
                          errors.email ? 'border-red-500/40' : 'border-white/5'
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <span className="text-[9px] text-red-400 font-bold block">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-white/40 uppercase font-black tracking-wider">Inquiry Objective</label>
                    <select
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-brand-orange/40 font-semibold uppercase tracking-wider"
                    >
                      <option value="general">General Gym Inquiry</option>
                      <option value="tour">Book Club Tour Slot</option>
                      <option value="pt">Request Trainer Profiles</option>
                      <option value="press">Corporate & Press</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-white/40 uppercase font-black tracking-wider">Message Content</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className={`w-full bg-white/5 border rounded-xl p-4 text-xs text-white focus:outline-none focus:border-brand-orange/40 font-semibold ${
                        errors.message ? 'border-red-500/40' : 'border-white/5'
                      }`}
                      placeholder="Specify your inquiry particulars here..."
                    />
                    {errors.message && <span className="text-[9px] text-red-400 font-bold block">{errors.message}</span>}
                  </div>

                  <button
                    type="submit"
                    className="btn-neon w-full py-4 rounded-xl text-xs uppercase tracking-widest font-black"
                  >
                    Send Concierge Message
                  </button>
                </form>
              )}
            </div>

          </div>
        </section>

        {/* Dynamic FAQ Accordion */}
        <section id="faq" className="py-24 px-4 max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Faq Desk</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
              GENERAL CLUB FAQS
            </h2>
            <p className="text-white/40 text-xs md:text-sm">
              Common operational specifications for visitors and registered members.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border-b border-white/5 py-2">
              <AccordionTrigger className="text-sm font-bold uppercase text-white hover:text-brand-orange transition-colors">
                Is parking available at the studio?
              </AccordionTrigger>
              <AccordionContent className="text-xs text-white/50 leading-relaxed pt-2">
                Yes, our Metro District facility offers complimentary secure underground parking for all active members (limit 3 hours per validation card). Bring your parking slip to the concierge desk.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-b border-white/5 py-2">
              <AccordionTrigger className="text-sm font-bold uppercase text-white hover:text-brand-orange transition-colors">
                What are the lockers room amenities?
              </AccordionTrigger>
              <AccordionContent className="text-xs text-white/50 leading-relaxed pt-2">
                All members receive a clean towel, secure locker access, high-pressure thermostatic rain showers, body soap, shampoo, and high-velocity hair dryers inside our premium locker chambers.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-b border-white/5 py-2">
              <AccordionTrigger className="text-sm font-bold uppercase text-white hover:text-brand-orange transition-colors">
                How do I register a corporate rate option?
              </AccordionTrigger>
              <AccordionContent className="text-xs text-white/50 leading-relaxed pt-2">
                Corporate rate brackets trigger for organizations with 5 or more active member registrations. Email our business coordinates at corporate@precisionfit.com to verify eligibility.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </main>

      <Footer />
    </div>
  );
}
