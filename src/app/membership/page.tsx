'use client';

import { useState } from 'react';
import Navigation from '@/components/fitness/Navigation';
import Footer from '@/components/fitness/Footer';
import { motion } from 'framer-motion';
import { Check, Info, Shield, HelpCircle, ArrowRight } from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

const addonsList = [
  { id: 'locker', name: 'Private VIP Locker & Towel Service', price: 20, desc: 'Secure temperature-controlled private locker + daily fresh Turkish towels.' },
  { id: 'cryo', name: 'Unlimited Cryo & Sauna Sessions', price: 45, desc: 'Daily access to sub-zero cryotherapy tanks and infrared diagnostic saunas.' },
  { id: 'meals', name: 'Premium Muscle Refuel Meal Prep', price: 120, desc: '10 custom macronutrient meals pre-prepared by the lab chef delivered weekly.' },
  { id: 'physio', name: 'Physiotherapist Dynamic Assessment', price: 60, desc: 'Bi-weekly 30-min active posture alignment checks and soft-tissue release.' },
];

export default function MembershipPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<'classic' | 'pro' | 'elite'>('pro');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  // Base pricing configurations
  const plans = {
    classic: { name: 'Precision Classic', basePrice: 79, yearlyPrice: 63, desc: 'Essential athletic conditioning access.' },
    pro: { name: 'Precision Pro', basePrice: 149, yearlyPrice: 119, desc: 'Fully optimized performance training + recovery.' },
    elite: { name: 'Precision Elite', basePrice: 249, yearlyPrice: 199, desc: 'Unrestricted VIP elite access coaching.' },
  };

  const activePlan = plans[selectedPlan];
  const activePrice = billingPeriod === 'monthly' ? activePlan.basePrice : activePlan.yearlyPrice;

  // Calculate Addon Pricing
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const addon = addonsList.find((a) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const totalMonthlyCost = activePrice + addonsTotal;

  const toggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] overflow-x-hidden">
      <Navigation />

      <main className="pt-32 pb-24">
        {/* Intro */}
        <section className="px-4 max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Membership Portal</span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              CHOOSE YOUR TIER
            </h1>
            <p className="text-white/50 text-sm md:text-lg leading-relaxed font-medium">
              Invest in a structured training framework. Choose your performance package and customize it with diagnostic add-ons below.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex justify-center items-center gap-4 pt-6">
            <span className={`text-xs font-bold uppercase tracking-wider ${billingPeriod === 'monthly' ? 'text-white' : 'text-white/40'}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="w-14 h-8 bg-white/5 border border-white/10 rounded-full p-1 relative transition-colors hover:border-brand-orange/40"
            >
              <motion.div
                layout
                className="w-6 h-6 rounded-full bg-brand-orange"
                animate={{ x: billingPeriod === 'monthly' ? 0 : 24 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${billingPeriod === 'yearly' ? 'text-white' : 'text-white/40'}`}>
                Annual Billing
              </span>
              <span className="text-[9px] bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded font-black tracking-widest uppercase">
                Save 20%
              </span>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            {Object.entries(plans).map(([key, plan]) => {
              const isSelected = selectedPlan === key;
              const price = billingPeriod === 'monthly' ? plan.basePrice : plan.yearlyPrice;
              
              return (
                <div
                  key={key}
                  onClick={() => setSelectedPlan(key as any)}
                  className={`glass-card rounded-2xl p-8 border cursor-pointer transition-all flex flex-col justify-between min-h-[380px] ${
                    isSelected
                      ? 'border-brand-orange bg-brand-orange/[0.02] shadow-lg shadow-brand-orange/5'
                      : 'border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-black uppercase tracking-wider text-white">{plan.name}</h3>
                      <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center ${isSelected ? 'border-brand-orange bg-brand-orange' : 'border-white/20'}`}>
                        {isSelected && <Check className="w-3 h-3 text-black stroke-[3]" />}
                      </div>
                    </div>
                    
                    <p className="text-xs text-white/40 leading-relaxed">{plan.desc}</p>
                    
                    <div className="space-y-1">
                      <div className="text-3xl md:text-5xl font-black text-white tracking-tight flex items-baseline">
                        <span>${price}</span>
                        <span className="text-xs font-semibold text-white/30 ml-1">/ month</span>
                      </div>
                      {billingPeriod === 'yearly' && (
                        <span className="text-[10px] text-brand-orange/60 font-semibold block">
                          Billed annually (${price * 12}/yr)
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-8">
                    <button className={`w-full py-3.5 rounded-xl text-xs uppercase tracking-widest font-black transition-all ${
                      isSelected
                        ? 'bg-brand-orange text-black font-extrabold'
                        : 'bg-white/5 border border-white/5 text-white/60 hover:text-white'
                    }`}>
                      {isSelected ? 'Active Selection' : 'Select Plan'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Add-ons Builder & Dynamic Total */}
        <section className="py-24 px-4 bg-[#0a0a0d] border-y border-white/5 mt-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Addon Selector */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Performance Boosters</span>
                <h2 className="text-2xl md:text-4xl font-black uppercase text-white tracking-tight">
                  CUSTOMIZE YOUR MEMBERSHIP
                </h2>
                <p className="text-xs text-white/40 leading-relaxed">
                  Toggle dynamic upgrades to include specialized post-training diagnostics, meals, or physio alignments directly in your plan.
                </p>
              </div>

              <div className="space-y-4 pt-4">
                {addonsList.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`glass-strong rounded-2xl p-5 border cursor-pointer transition-all flex items-start gap-4 ${
                        isChecked
                          ? 'border-brand-gold bg-brand-gold/[0.01]'
                          : 'border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 ${isChecked ? 'border-brand-gold bg-brand-gold' : 'border-white/20'}`}>
                        {isChecked && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                      </div>
                      <div className="flex-grow space-y-1.5">
                        <div className="flex justify-between items-center">
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider">{addon.name}</h4>
                          <span className="text-xs font-black text-brand-gold">+${addon.price}/mo</span>
                        </div>
                        <p className="text-xs text-white/40 leading-relaxed">{addon.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Price Preview Card */}
            <div className="lg:col-span-5 glass-card rounded-3xl p-8 border border-white/10 sticky top-28 space-y-6 bg-gradient-to-br from-white/[0.01] to-transparent">
              <div className="border-b border-white/5 pb-4 space-y-1">
                <span className="text-[9px] uppercase font-black tracking-widest text-brand-orange">Summary Overview</span>
                <h3 className="text-lg font-black text-white uppercase tracking-wide">Dynamic Plan Cost</h3>
              </div>

              <div className="space-y-4 text-xs font-semibold">
                <div className="flex justify-between">
                  <span className="text-white/40">Selected Package:</span>
                  <span className="text-white">{activePlan.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Package Rate:</span>
                  <span className="text-white">${activePrice}/mo</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Add-ons Selected:</span>
                  <span className="text-brand-gold">+{selectedAddons.length} added</span>
                </div>
                {selectedAddons.length > 0 && (
                  <ul className="space-y-1.5 pl-4 border-l border-brand-gold/20 text-[11px] text-white/50">
                    {selectedAddons.map((id) => {
                      const ad = addonsList.find((a) => a.id === id);
                      return ad ? <li key={id}>+ {ad.name}</li> : null;
                    })}
                  </ul>
                )}
              </div>

              <div className="pt-6 border-t border-white/5 space-y-2">
                <span className="text-[10px] uppercase font-black text-white/30 block">Estimated Total Monthly Cost</span>
                <div className="text-4xl md:text-5xl font-black text-white tracking-tight flex items-baseline">
                  <span>${totalMonthlyCost}</span>
                  <span className="text-xs font-bold text-white/30 ml-1">/ month</span>
                </div>
              </div>

              <button className="btn-neon w-full py-4 rounded-xl text-xs uppercase tracking-widest font-black flex items-center justify-center gap-2 group">
                Confirm & Register Plan
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center gap-2 text-[10px] text-white/30 leading-normal">
                <Shield className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>Secure onboarding. Post-booking dynamic biometrics and locker alignment takes 10 mins at club reception.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed FAQ */}
        <section id="faq" className="py-24 px-4 max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Help Desk</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
              MEMBERSHIP FAQS
            </h2>
            <p className="text-white/40 text-xs md:text-sm">
              Answers regarding billing cycles, cancellation regulations, and freeze policies.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border-b border-white/5 py-2">
              <AccordionTrigger className="text-sm font-bold uppercase text-white hover:text-brand-orange transition-colors">
                What is the membership freeze policy?
              </AccordionTrigger>
              <AccordionContent className="text-xs text-white/50 leading-relaxed pt-2">
                All Pro and Elite members are entitled to up to 60 days of complimentary membership freeze per calendar year. Request freeze parameters via the portal 48 hours prior to the next billing cycle.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-b border-white/5 py-2">
              <AccordionTrigger className="text-sm font-bold uppercase text-white hover:text-brand-orange transition-colors">
                Can I cancel my billing split mid-term?
              </AccordionTrigger>
              <AccordionContent className="text-xs text-white/50 leading-relaxed pt-2">
                Monthly billing options can be cancelled at any point with a 30-day notice requirement. Annual contract options are committed for 12 months, with options to transfer the active profile to another individual for a $35 transfer fee.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-b border-white/5 py-2">
              <AccordionTrigger className="text-sm font-bold uppercase text-white hover:text-brand-orange transition-colors">
                How does the onboarding biometric alignment process work?
              </AccordionTrigger>
              <AccordionContent className="text-xs text-white/50 leading-relaxed pt-2">
                Upon buying a package, you will schedule a 15-minute diagnostic appointment. Our staff registers your RF locker bands, sets up profile stats on the dynamic tracking app, and conducts an optional posture scan.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border-b border-white/5 py-2">
              <AccordionTrigger className="text-sm font-bold uppercase text-white hover:text-brand-orange transition-colors">
                Are guest passes included in my plan?
              </AccordionTrigger>
              <AccordionContent className="text-xs text-white/50 leading-relaxed pt-2">
                Classic plans get 1 complimentary guest pass per month. Pro plans get 3 passes, and Elite members get unlimited weekend guest access (limit 1 guest per day). All guests must register ID at front concierge.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </main>

      <Footer />
    </div>
  );
}
