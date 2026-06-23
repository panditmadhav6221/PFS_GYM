'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, CheckCircle2, CreditCard, Calendar, User, Lock } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName: string;
  price: string;
}

export default function BookingModal({ isOpen, onClose, planName, price }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    cardNumber: '', expiry: '', cvv: '',
  });
  const [isComplete, setIsComplete] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsComplete(true);
    setTimeout(() => {
      setIsComplete(false);
      setStep(1);
      onClose();
    }, 3000);
  };

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-neon-blue/50 transition-colors placeholder:text-white/15";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', bounce: 0.2 }}
            className="relative w-full max-w-lg glass-strong rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative p-8 pb-0">
              <button
                onClick={onClose}
                className="absolute top-6 right-6 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4 text-white/50" />
              </button>

              {isComplete ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle2 className="w-20 h-20 text-green-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Welcome to Precision!</h3>
                  <p className="text-white/40">Your {planName} membership is now active.</p>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    {[1, 2].map((s) => (
                      <div key={s} className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                          step >= s
                            ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white'
                            : 'bg-white/5 text-white/30'
                        }`}>
                          {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                        </div>
                        {s < 2 && <div className={`w-12 h-0.5 transition-colors duration-300 ${step > 1 ? 'bg-neon-blue' : 'bg-white/10'}`} />}
                      </div>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold text-white mt-4">Join Precision Fitness</h3>
                  <p className="text-white/40 text-sm mt-1">
                    {planName} — <span className="text-neon-blue font-semibold">${price}/mo</span>
                  </p>
                </>
              )}

              {/* Form */}
              {!isComplete && (
                <form onSubmit={handleSubmit} className="p-8">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-2 text-sm text-white/40 mb-4">
                          <User className="w-4 h-4" />
                          <span>Personal Information</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <input type="text" required placeholder="First Name" value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} className={inputClass} />
                          <input type="text" required placeholder="Last Name" value={formData.lastName}
                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className={inputClass} />
                        </div>
                        <input type="email" required placeholder="Email Address" value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
                        <input type="tel" required placeholder="Phone Number" value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputClass} />
                        <button type="button" onClick={() => setStep(2)} className="btn-neon w-full py-4 rounded-xl text-sm uppercase tracking-widest mt-2">
                          Continue to Payment
                        </button>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-2 text-sm text-white/40 mb-4">
                          <CreditCard className="w-4 h-4" />
                          <span>Payment Details</span>
                          <Lock className="w-3 h-3 ml-auto text-green-400" />
                        </div>
                        <input type="text" required placeholder="Card Number" value={formData.cardNumber}
                          onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })} className={inputClass} />
                        <div className="grid grid-cols-2 gap-4">
                          <input type="text" required placeholder="MM/YY" value={formData.expiry}
                            onChange={(e) => setFormData({ ...formData, expiry: e.target.value })} className={inputClass} />
                          <input type="text" required placeholder="CVV" value={formData.cvv}
                            onChange={(e) => setFormData({ ...formData, cvv: e.target.value })} className={inputClass} />
                        </div>
                        <div className="glass rounded-xl p-4 flex items-center justify-between">
                          <div>
                            <div className="text-xs text-white/30">Total Due Today</div>
                            <div className="text-2xl font-bold text-white">$0.00</div>
                            <div className="text-xs text-white/20">7-day free trial</div>
                          </div>
                          <Calendar className="w-8 h-8 text-neon-blue/40" />
                        </div>
                        <div className="flex gap-3 mt-2">
                          <button type="button" onClick={() => setStep(1)} className="btn-outline-neon flex-1 py-4 rounded-xl text-sm uppercase tracking-widest">
                            Back
                          </button>
                          <button type="submit" className="btn-neon flex-[2] py-4 rounded-xl text-sm uppercase tracking-widest">
                            Start Free Trial
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}