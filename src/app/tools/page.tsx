'use client';

import { useState } from 'react';
import Navigation from '@/components/fitness/Navigation';
import Footer from '@/components/fitness/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Calculator, Flame, Activity, MessageSquare, Send, User, ChevronRight, Check } from 'lucide-react';

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<'ai' | 'bmi' | 'macros' | 'split'>('ai');

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] overflow-x-hidden">
      <Navigation />

      <main className="pt-32 pb-24">
        <section className="px-4 max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-orange font-black">Interactive Diagnostic Hub</span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              FITNESS TOOLKIT
            </h1>
            <p className="text-white/50 text-sm md:text-lg leading-relaxed font-medium">
              Analyze your biometric requirements instantly. Compute dynamic calorie targets, layout skeletal index stats, and draft structural training schedules below.
            </p>
          </div>

          {/* Tool Tab Bar */}
          <div className="glass rounded-2xl p-2 border border-white/5 max-w-4xl mx-auto flex flex-col sm:flex-row gap-1">
            {[
              { id: 'ai', label: 'AI Fitness Coach', icon: Bot },
              { id: 'bmi', label: 'BMI & Body Comp', icon: Calculator },
              { id: 'macros', label: 'Macros Calculator', icon: Flame },
              { id: 'split', label: '5-Day Split Generator', icon: Activity },
            ].map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-brand-orange text-black font-extrabold shadow-lg shadow-brand-orange/15'
                      : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tool Content */}
          <div className="glass-strong rounded-3xl p-6 md:p-10 border border-white/5 max-w-4xl mx-auto bg-gradient-to-br from-white/[0.01] to-transparent min-h-[450px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex-grow flex flex-col"
              >
                {activeTab === 'ai' && <AICoachTool />}
                {activeTab === 'bmi' && <BMITool />}
                {activeTab === 'macros' && <MacrosTool />}
                {activeTab === 'split' && <WorkoutGeneratorTool />}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// ----------------------------------------------------
// 1. AI COACH TOOL
// ----------------------------------------------------
function AICoachTool() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Welcome back. I am your Precision AI Assistant. Ask me anything regarding periodization parameters, bio-nutrition ratios, recovery science, or our facility packages.' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    "What is the best protein intake for hypertrophy?",
    "Suggest a recovery routine for sore hamstrings.",
    "Explain progressive overload rules for squats.",
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setIsTyping(true);

    // Realistic fitness responses based on keyword queries
    setTimeout(() => {
      let reply = "I've logged that. For optimal performance adjustments matching your biomechanics, I suggest combining this with a physical assessment at our club. What specific goal are you targeting next?";
      const low = text.toLowerCase();

      if (low.includes('protein') || low.includes('intake') || low.includes('diet') || low.includes('macros')) {
        reply = "For active muscle building (hypertrophy), target 1.6 to 2.2 grams of protein per kilogram of body weight. Distribute this across 4 main feedings to sustain optimal muscle protein synthesis parameters.";
      } else if (low.includes('recovery') || low.includes('sore') || low.includes('rest') || low.includes('stretching')) {
        reply = "Accelerate lactic clearance: We suggest 3 mins in our sub-zero Cryo tank followed by 15 mins in the Infrared Sauna at 140°F. Pair this with active foam rolling of soft tissues.";
      } else if (low.includes('squat') || low.includes('overload') || low.includes('strength') || low.includes('bench')) {
        reply = "Enforce progressive overload: Systematically scale variables weekly. Increase working weight by 2.5% to 5%, add 1 working rep per set at the same weight, or reduce rest intervals by 15 seconds.";
      }

      setMessages((prev) => [...prev, { role: 'ai', text: reply }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="flex-grow flex flex-col justify-between space-y-6">
      <div className="space-y-2 border-b border-white/5 pb-4">
        <h3 className="text-lg font-black uppercase text-white tracking-wide">AI FITNESS ASSISTANT</h3>
        <p className="text-xs text-white/40">Ask dynamic training questions for instant response configurations.</p>
      </div>

      {/* Chat History */}
      <div className="flex-grow min-h-[220px] max-h-[300px] overflow-y-auto space-y-4 pr-2 scrollbar-thin">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'ai' && (
              <div className="w-8 h-8 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-brand-orange" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-xl px-4 py-3 text-xs leading-relaxed ${
              msg.role === 'user'
                ? 'bg-brand-orange/10 border border-brand-orange/25 text-white font-semibold'
                : 'bg-white/5 text-white/60'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3 justify-start items-center">
            <div className="w-8 h-8 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center">
              <Bot className="w-4 h-4 text-brand-orange" />
            </div>
            <div className="bg-white/5 rounded-xl px-4 py-3 flex gap-1 items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>

      {/* Quick suggestions */}
      <div className="flex flex-wrap gap-2 pt-2">
        {quickQuestions.map((q) => (
          <button
            key={q}
            onClick={() => handleSend(q)}
            className="text-[10px] bg-white/5 hover:bg-white/10 text-white/50 border border-white/5 px-3 py-1.5 rounded-lg text-left font-bold"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2 pt-2 border-t border-white/5">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
          placeholder="Ask about sets, reps, split variables..."
          className="flex-1 bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-orange/40 font-semibold"
        />
        <button
          onClick={() => handleSend(input)}
          className="w-10 h-10 rounded-xl bg-brand-orange text-black flex items-center justify-center hover:opacity-90 transition-opacity flex-shrink-0"
        >
          <Send className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 2. BMI TOOL
// ----------------------------------------------------
function BMITool() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState<{ bmi: number; category: string; percent: number; color: string } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      const bmi = w / (h * h);
      let category = '';
      let color = 'text-green-400';
      let percent = 50;

      if (bmi < 18.5) {
        category = 'Underweight';
        color = 'text-blue-400';
        percent = Math.min(25, (bmi / 18.5) * 25);
      } else if (bmi < 25) {
        category = 'Optimal Weight';
        color = 'text-green-400';
        percent = 25 + ((bmi - 18.5) / 6.5) * 25;
      } else if (bmi < 30) {
        category = 'Overweight';
        color = 'text-yellow-400';
        percent = 50 + ((bmi - 25) / 5) * 25;
      } else {
        category = 'Obese Range';
        color = 'text-brand-orange';
        percent = 75 + Math.min(25, ((bmi - 30) / 10) * 25);
      }

      setResult({ bmi: parseFloat(bmi.toFixed(1)), category, percent, color });
    }
  };

  return (
    <div className="flex-grow flex flex-col justify-between space-y-6">
      <div className="space-y-2 border-b border-white/5 pb-4">
        <h3 className="text-lg font-black uppercase text-white tracking-wide">BMI & COMPOSITION</h3>
        <p className="text-xs text-white/40">Calculate standard body-mass thresholds relative to height scaling.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] text-white/40 uppercase font-black tracking-wider">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-orange/40 font-semibold"
            placeholder="e.g. 74"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] text-white/40 uppercase font-black tracking-wider">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-orange/40 font-semibold"
            placeholder="e.g. 180"
          />
        </div>
      </div>

      <button
        onClick={calculate}
        className="btn-neon w-full py-4 rounded-xl text-xs uppercase tracking-widest font-black"
      >
        Calculate Body Index
      </button>

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-2xl p-6 border border-white/5 space-y-6"
        >
          <div className="flex justify-between items-baseline">
            <div>
              <span className="text-[9px] uppercase font-black text-white/30 tracking-wider">Computed Score</span>
              <div className="text-3xl font-black text-white">{result.bmi}</div>
            </div>
            <div className="text-right">
              <span className="text-[9px] uppercase font-black text-white/30 tracking-wider">Classification</span>
              <div className={`text-sm font-black uppercase ${result.color}`}>{result.category}</div>
            </div>
          </div>

          {/* Visual Progress Scale */}
          <div className="space-y-2">
            <div className="relative h-2.5 bg-white/5 rounded-full border border-white/10 overflow-hidden">
              <div className="absolute top-0 bottom-0 left-0 w-1/4 bg-blue-500/20 border-r border-white/10" />
              <div className="absolute top-0 bottom-0 left-1/4 w-1/4 bg-green-500/20 border-r border-white/10" />
              <div className="absolute top-0 bottom-0 left-2/4 w-1/4 bg-yellow-500/20 border-r border-white/10" />
              <div className="absolute top-0 bottom-0 left-3/4 w-1/4 bg-brand-orange/20" />
              
              {/* Pointer */}
              <motion.div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
                initial={{ left: 0 }}
                animate={{ left: `${result.percent}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
            <div className="flex justify-between text-[8px] uppercase font-bold text-white/30 tracking-wider">
              <span>Under (&lt;18.5)</span>
              <span>Optimal (18.5-25)</span>
              <span>Over (25-30)</span>
              <span>Obese (&gt;30)</span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ----------------------------------------------------
// 3. MACROS TOOL
// ----------------------------------------------------
function MacrosTool() {
  const [weight, setWeight] = useState('');
  const [activity, setActivity] = useState('moderate');
  const [dietStyle, setDietStyle] = useState<'balanced' | 'lowcarb' | 'highprotein'>('balanced');
  const [result, setResult] = useState<{ calories: number; protein: number; carbs: number; fats: number } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    if (w > 0) {
      const bmr = 10 * w + 625 - 150 + 5; // simplified standard BMR
      const activityMultipliers = { sedentary: 1.2, moderate: 1.55, intense: 1.8 };
      const tdee = Math.round(bmr * (activityMultipliers as any)[activity]);

      // Splits: Protein (4kcal/g), Carbs (4kcal/g), Fats (9kcal/g)
      let proteinPct = 0.3;
      let carbPct = 0.4;
      let fatPct = 0.3;

      if (dietStyle === 'lowcarb') { proteinPct = 0.35; carbPct = 0.15; fatPct = 0.5; }
      else if (dietStyle === 'highprotein') { proteinPct = 0.45; carbPct = 0.25; fatPct = 0.3; }

      setResult({
        calories: tdee,
        protein: Math.round((tdee * proteinPct) / 4),
        carbs: Math.round((tdee * carbPct) / 4),
        fats: Math.round((tdee * fatPct) / 9),
      });
    }
  };

  return (
    <div className="flex-grow flex flex-col justify-between space-y-6">
      <div className="space-y-2 border-b border-white/5 pb-4">
        <h3 className="text-lg font-black uppercase text-white tracking-wide">MACROS CALCULATOR</h3>
        <p className="text-xs text-white/40">Compute custom Protein, Fat, and Carb metrics based on dietary style.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] text-white/40 uppercase font-black tracking-wider">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-orange/40 font-semibold"
            placeholder="e.g. 80"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] text-white/40 uppercase font-black tracking-wider">Activity Frequency</label>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-orange/40 font-semibold uppercase tracking-wider"
          >
            <option value="sedentary">Sedentary (1-2x/wk)</option>
            <option value="moderate">Moderate (3-4x/wk)</option>
            <option value="intense">Intense (5-7x/wk)</option>
          </select>
        </div>
      </div>

      {/* Diet Style Selector */}
      <div className="space-y-2">
        <label className="text-[10px] text-white/40 uppercase font-black tracking-wider block">Dietary Style Preference</label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'balanced', label: 'Balanced (40/30/30)' },
            { id: 'lowcarb', label: 'Low Carb / Keto' },
            { id: 'highprotein', label: 'High Protein Shred' },
          ].map((style) => (
            <button
              key={style.id}
              onClick={() => setDietStyle(style.id as any)}
              className={`py-2.5 px-2 rounded-xl text-[9px] uppercase tracking-wider font-bold transition-all ${
                dietStyle === style.id
                  ? 'bg-brand-orange/10 border border-brand-orange/40 text-brand-orange'
                  : 'bg-white/5 border border-white/5 text-white/40 hover:text-white/60'
              }`}
            >
              {style.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={calculate}
        className="btn-neon w-full py-4 rounded-xl text-xs uppercase tracking-widest font-black"
      >
        Calculate Macros
      </button>

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-2xl p-6 border border-white/5 grid grid-cols-4 gap-4 divide-x divide-white/5 text-center"
        >
          <div>
            <span className="text-[9px] uppercase font-black text-white/30 tracking-wider block mb-1">Calories</span>
            <div className="text-base md:text-xl font-black text-white">{result.calories}</div>
            <span className="text-[8px] text-white/20 uppercase font-bold">kcal/day</span>
          </div>
          <div>
            <span className="text-[9px] uppercase font-black text-brand-orange tracking-wider block mb-1">Protein</span>
            <div className="text-base md:text-xl font-black text-brand-orange">{result.protein}g</div>
            <span className="text-[8px] text-white/20 uppercase font-bold">4 kcal/g</span>
          </div>
          <div>
            <span className="text-[9px] uppercase font-black text-brand-gold tracking-wider block mb-1">Carbs</span>
            <div className="text-base md:text-xl font-black text-brand-gold">{result.carbs}g</div>
            <span className="text-[8px] text-white/20 uppercase font-bold">4 kcal/g</span>
          </div>
          <div>
            <span className="text-[9px] uppercase font-black text-white/60 tracking-wider block mb-1">Fats</span>
            <div className="text-base md:text-xl font-black text-white/80">{result.fats}g</div>
            <span className="text-[8px] text-white/20 uppercase font-bold">9 kcal/g</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ----------------------------------------------------
// 4. WORKOUT PLANNER GENERATOR TOOL
// ----------------------------------------------------
function WorkoutGeneratorTool() {
  const [goal, setGoal] = useState<'mass' | 'shred' | 'strength'>('mass');
  const [level, setLevel] = useState<'beginner' | 'advanced'>('beginner');
  const [workout, setWorkout] = useState<any[] | null>(null);
  const [copied, setCopied] = useState(false);

  const generateSplit = () => {
    const chestEx = level === 'advanced' ? 'Incline DB Press (4 sets x 8 reps)' : 'DB Flat Press (3 sets x 10 reps)';
    const squatEx = level === 'advanced' ? 'Back Squats (4 sets x 6 reps [RPE 8])' : 'Goblet Squats (3 sets x 12 reps)';
    const pullEx = level === 'advanced' ? 'Weighted Pullups (4 sets x 8 reps)' : 'Lat Pulldowns (3 sets x 10 reps)';

    const splits = {
      mass: [
        { day: 'Day 1: Push Focus (Hypertrophy)', details: `${chestEx}, Overhead Press, Lateral Raises, Tricep pushdowns` },
        { day: 'Day 2: Pull Focus (Hypertrophy)', details: `${pullEx}, Barbell Rows, Face Pulls, Incline Hammer Curls` },
        { day: 'Day 3: Mobility & Active Rest Recovery', details: 'Foam Rolling (15 mins), Yoga Flow splits, cryotherapy session' },
        { day: 'Day 4: Leg Focus (Hypertrophy)', details: `${squatEx}, Romanian Deadlifts, Leg Extensions, Calf Raises` },
        { day: 'Day 5: Shoulder & Core focus', details: 'Arnold Press, Rear Delt flyes, Hanging leg raises, plank configurations' },
      ],
      shred: [
        { day: 'Day 1: Upper Body Conditioning (Metabolic)', details: 'DB Flat Press, Cable Rows, Kettlebell swings, Jump rope' },
        { day: 'Day 2: Lower Body Conditioning (Metabolic)', details: 'Leg press, Kettlebell goblet squat, Row machine sprint intervals' },
        { day: 'Day 3: Parasympathetic Active Recovery', details: 'Cryotherapy, Contrast water therapy protocol, soft mobility flow' },
        { day: 'Day 4: HIIT Aerobic Threshold', details: 'Skierg sprints (30s on/30s off), battle rope complexes, medicine ball slams' },
        { day: 'Day 5: Core Integrity & Flexibility', details: 'Ab-wheel rollouts, side-plank lifts, deep hamstring dynamic stretching' },
      ],
      strength: [
        { day: 'Day 1: Bench Press Max Curve (Progressive Overload)', details: 'Flat Bench Press (5 sets x 5 reps), Overhead Press, Weighted Dips' },
        { day: 'Day 2: Deadlift Max Curve (Progressive Overload)', details: 'Conventional Deadlift (5 sets x 3 reps), Barbell Row, Shrugs' },
        { day: 'Day 3: Joint Stabilization & Active Mobility', details: 'Rotator cuff band drills, hip flexor release, cryo protocol' },
        { day: 'Day 4: Squat Max Curve (Progressive Overload)', details: 'Barbell Back Squat (5 sets x 5 reps), Leg curls, Calf raises' },
        { day: 'Day 5: Accessory Rotation Split', details: 'Dumbbell incline press, pull-ups, lateral raises, ab curl combinations' },
      ],
    };

    setWorkout(splits[goal]);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!workout) return;
    const text = workout.map((w) => `${w.day}\n- Exercises: ${w.details}`).join('\n\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-grow flex flex-col justify-between space-y-6">
      <div className="space-y-2 border-b border-white/5 pb-4">
        <h3 className="text-lg font-black uppercase text-white tracking-wide">5-DAY SPLIT GENERATOR</h3>
        <p className="text-xs text-white/40">Select targets to output specialized progressive training programs.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] text-white/40 uppercase font-black tracking-wider block">Training Objective</label>
          <div className="flex flex-col gap-2">
            {[
              { id: 'mass', label: 'Mass Gain / Hypertrophy' },
              { id: 'shred', label: 'Lean Shred / Conditioning' },
              { id: 'strength', label: 'Absolute Strength Max' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setGoal(opt.id as any)}
                className={`py-3 px-4 rounded-xl text-[10px] uppercase font-bold text-left tracking-wide transition-all ${
                  goal === opt.id
                    ? 'bg-brand-orange/10 border border-brand-orange/40 text-brand-orange'
                    : 'bg-white/5 border border-white/5 text-white/40 hover:text-white/60'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-white/40 uppercase font-black tracking-wider block">Coaching Experience</label>
          <div className="flex flex-col gap-2">
            {[
              { id: 'beginner', label: 'Beginner / Intermediate' },
              { id: 'advanced', label: 'Advanced Athlete' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setLevel(opt.id as any)}
                className={`py-3 px-4 rounded-xl text-[10px] uppercase font-bold text-left tracking-wide transition-all ${
                  level === opt.id
                    ? 'bg-brand-gold/10 border border-brand-gold/40 text-brand-gold'
                    : 'bg-white/5 border border-white/5 text-white/40 hover:text-white/60'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={generateSplit}
        className="btn-neon w-full py-4 rounded-xl text-xs uppercase tracking-widest font-black"
      >
        Generate Custom Split
      </button>

      {workout && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-2xl p-6 border border-white/5 space-y-4"
        >
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-[9px] uppercase font-black text-white/30 tracking-wider">Computed 5-Day Split</span>
            <button
              onClick={handleCopy}
              className="text-[10px] uppercase font-black text-brand-orange hover:text-brand-orange/80 transition-colors flex items-center gap-1"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Split Copied
                </>
              ) : (
                'Copy Split Text'
              )}
            </button>
          </div>

          <div className="space-y-3 max-h-[160px] overflow-y-auto pr-2 scrollbar-thin text-xs leading-normal">
            {workout.map((w, index) => (
              <div key={index} className="space-y-1">
                <span className="font-bold text-white uppercase tracking-wide text-[11px] block">{w.day}</span>
                <p className="text-white/50">{w.details}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
