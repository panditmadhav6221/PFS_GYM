'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  MessageCircle, Send, Bot, User, Calculator, Flame, Activity, X, Minimize2, Maximize2
} from 'lucide-react';

// BMI Calculator
function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState<{ bmi: number; category: string; color: string } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      const bmi = w / (h * h);
      let category = '';
      let color = '';
      if (bmi < 18.5) { category = 'Underweight'; color = 'text-blue-400'; }
      else if (bmi < 25) { category = 'Normal Weight'; color = 'text-green-400'; }
      else if (bmi < 30) { category = 'Overweight'; color = 'text-yellow-400'; }
      else { category = 'Obese'; color = 'text-red-400'; }
      setResult({ bmi: parseFloat(bmi.toFixed(1)), category, color });
    }
  };

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-bold text-white flex items-center gap-2">
        <Calculator className="w-5 h-5 text-neon-blue" />
        BMI Calculator
      </h4>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-white/40 mb-1 block">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue/50 transition-colors placeholder:text-white/20"
            placeholder="70"
          />
        </div>
        <div>
          <label className="text-xs text-white/40 mb-1 block">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-blue/50 transition-colors placeholder:text-white/20"
            placeholder="175"
          />
        </div>
      </div>
      <button onClick={calculate} className="btn-neon w-full py-3 rounded-xl text-sm uppercase tracking-widest">
        Calculate BMI
      </button>
      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-xl p-4 text-center"
        >
          <div className={`text-4xl font-bold ${result.color}`}>{result.bmi}</div>
          <div className="text-white/40 text-sm mt-1">{result.category}</div>
        </motion.div>
      )}
    </div>
  );
}

// Calorie Calculator
function CalorieCalculator() {
  const [weight, setWeight] = useState('');
  const [activity, setActivity] = useState('moderate');
  const [goal, setGoal] = useState('maintain');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    if (w > 0) {
      const bmr = 10 * w + 6.25 * 175 - 5 * 30 + 5;
      const multipliers: Record<string, number> = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, veryActive: 1.9 };
      const goalModifiers: Record<string, number> = { lose: -500, maintain: 0, gain: 300 };
      const tdee = bmr * multipliers[activity] + goalModifiers[goal];
      setResult(Math.round(tdee));
    }
  };

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-bold text-white flex items-center gap-2">
        <Flame className="w-5 h-5 text-neon-purple" />
        Calorie Calculator
      </h4>
      <div>
        <label className="text-xs text-white/40 mb-1 block">Weight (kg)</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-purple/50 transition-colors placeholder:text-white/20"
          placeholder="70"
        />
      </div>
      <div>
        <label className="text-xs text-white/40 mb-1 block">Activity Level</label>
        <select
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-neon-purple/50 transition-colors appearance-none"
        >
          <option value="sedentary" className="bg-[#0a0a1a]">Sedentary</option>
          <option value="light" className="bg-[#0a0a1a]">Light Activity</option>
          <option value="moderate" className="bg-[#0a0a1a]">Moderate Activity</option>
          <option value="active" className="bg-[#0a0a1a]">Very Active</option>
          <option value="veryActive" className="bg-[#0a0a1a]">Athlete Level</option>
        </select>
      </div>
      <div>
        <label className="text-xs text-white/40 mb-1 block">Goal</label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: 'lose', label: 'Lose' },
            { value: 'maintain', label: 'Maintain' },
            { value: 'gain', label: 'Gain' },
          ].map((g) => (
            <button
              key={g.value}
              onClick={() => setGoal(g.value)}
              className={`py-2.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                goal === g.value
                  ? 'bg-neon-purple/20 border border-neon-purple/40 text-neon-purple'
                  : 'bg-white/5 border border-white/10 text-white/40 hover:text-white/60'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>
      <button onClick={calculate} className="btn-neon w-full py-3 rounded-xl text-sm uppercase tracking-widest">
        Calculate Calories
      </button>
      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-xl p-4 text-center"
        >
          <div className="text-4xl font-bold text-purple-400">{result}</div>
          <div className="text-white/40 text-sm mt-1">calories / day</div>
        </motion.div>
      )}
    </div>
  );
}

// AI Chatbot
function AIChatbot() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Hi! I\'m your AI Fitness Assistant. Ask me about workouts, nutrition, recovery, or anything fitness-related!' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const responses: Record<string, string> = {
    'workout': 'For optimal results, I recommend a mix of strength training (3x/week) and cardio (2x/week). Based on your goals, let me suggest a push-pull-legs split with progressive overload.',
    'nutrition': 'Focus on whole foods with a balance of macros: 1.6-2.2g protein per kg bodyweight, healthy fats (0.8-1g/kg), and the rest from complex carbs. Timing matters too!',
    'recovery': 'Recovery is where growth happens. Prioritize 7-9 hours of sleep, use our cryotherapy chamber, and consider foam rolling for 10 minutes post-workout.',
    'membership': 'Our Precision Pro plan at $149/month is our most popular. It includes AI-personalized workouts, 4 PT sessions, and full recovery zone access. Shall I help you book a tour?',
    'default': 'Great question! For personalized advice, I\'d recommend booking a free consultation with one of our trainers. They can create a custom plan based on your specific goals and current fitness level.',
  };

  const getResponse = (msg: string) => {
    const lower = msg.toLowerCase();
    if (lower.includes('workout') || lower.includes('exercise') || lower.includes('train')) return responses['workout'];
    if (lower.includes('nutrition') || lower.includes('diet') || lower.includes('eat') || lower.includes('protein')) return responses['nutrition'];
    if (lower.includes('recovery') || lower.includes('sleep') || lower.includes('rest') || lower.includes('sore')) return responses['recovery'];
    if (lower.includes('member') || lower.includes('price') || lower.includes('plan') || lower.includes('cost')) return responses['membership'];
    return responses['default'];
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'ai', text: getResponse(userMsg) }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-bold text-white flex items-center gap-2">
        <Bot className="w-5 h-5 text-neon-blue" />
        AI Fitness Assistant
      </h4>
      <div className="glass rounded-xl overflow-hidden">
        <div className="h-64 overflow-y-auto p-4 space-y-3" style={{ scrollbarWidth: 'thin' }}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                msg.role === 'ai' ? 'bg-neon-blue/10' : 'bg-neon-purple/10'
              }`}>
                {msg.role === 'ai' ? <Bot className="w-4 h-4 text-neon-blue" /> : <User className="w-4 h-4 text-neon-purple" />}
              </div>
              <div className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'ai' ? 'bg-white/5 text-white/70' : 'bg-neon-blue/10 text-white/90'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-lg bg-neon-blue/10 flex items-center justify-center">
                <Bot className="w-4 h-4 text-neon-blue" />
              </div>
              <div className="bg-white/5 rounded-xl px-4 py-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="border-t border-white/5 p-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-neon-blue/50 transition-colors placeholder:text-white/20"
              placeholder="Ask about fitness..."
            />
            <button
              onClick={sendMessage}
              className="w-10 h-10 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Workout Planner
function WorkoutPlanner() {
  const [days, setDays] = useState<string[]>(['Push Day', 'Pull Day', 'Leg Day', 'Rest', 'Upper Body', 'Lower Body', 'Rest']);
  const [selectedDay, setSelectedDay] = useState(0);

  const exercises: Record<string, { name: string; sets: string; reps: string }[]> = {
    'Push Day': [
      { name: 'Bench Press', sets: '4', reps: '8-10' },
      { name: 'Overhead Press', sets: '3', reps: '10-12' },
      { name: 'Incline DB Press', sets: '3', reps: '10-12' },
      { name: 'Lateral Raises', sets: '4', reps: '15-20' },
      { name: 'Tricep Pushdowns', sets: '3', reps: '12-15' },
    ],
    'Pull Day': [
      { name: 'Deadlifts', sets: '4', reps: '5-8' },
      { name: 'Pull-ups', sets: '4', reps: '8-12' },
      { name: 'Barbell Rows', sets: '3', reps: '8-10' },
      { name: 'Face Pulls', sets: '3', reps: '15-20' },
      { name: 'Bicep Curls', sets: '3', reps: '12-15' },
    ],
    'Leg Day': [
      { name: 'Squats', sets: '4', reps: '8-10' },
      { name: 'Romanian Deadlift', sets: '3', reps: '10-12' },
      { name: 'Leg Press', sets: '3', reps: '12-15' },
      { name: 'Leg Curls', sets: '3', reps: '12-15' },
      { name: 'Calf Raises', sets: '4', reps: '15-20' },
    ],
    'Rest': [],
    'Upper Body': [
      { name: 'DB Bench Press', sets: '3', reps: '10-12' },
      { name: 'Cable Rows', sets: '3', reps: '10-12' },
      { name: 'Arnold Press', sets: '3', reps: '10-12' },
      { name: 'Lat Pulldown', sets: '3', reps: '10-12' },
      { name: 'Superset: Curls + Ext', sets: '3', reps: '12 each' },
    ],
    'Lower Body': [
      { name: 'Front Squats', sets: '4', reps: '8-10' },
      { name: 'Bulgarian Split Squat', sets: '3', reps: '10 each' },
      { name: 'Hip Thrusts', sets: '3', reps: '12-15' },
      { name: 'Leg Extensions', sets: '3', reps: '12-15' },
      { name: 'Plank Holds', sets: '3', reps: '60s' },
    ],
  };

  const currentExercises = exercises[days[selectedDay]] || [];

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-bold text-white flex items-center gap-2">
        <Activity className="w-5 h-5 text-neon-pink" />
        Workout Planner
      </h4>
      {/* Day Selector */}
      <div className="flex gap-1 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
        {days.map((day, i) => (
          <button
            key={day}
            onClick={() => setSelectedDay(i)}
            className={`flex-shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap ${
              selectedDay === i
                ? 'bg-neon-pink/20 border border-neon-pink/40 text-neon-pink'
                : 'bg-white/5 border border-white/10 text-white/40 hover:text-white/60'
            }`}
          >
            {day}
          </button>
        ))}
      </div>
      {/* Exercises */}
      <div className="glass rounded-xl overflow-hidden">
        {currentExercises.length === 0 ? (
          <div className="p-8 text-center text-white/30">
            <div className="text-3xl mb-2">🧘</div>
            <div className="text-sm">Recovery day — rest and recharge!</div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-12 gap-2 px-4 py-3 border-b border-white/5 text-xs uppercase tracking-wider text-white/30 font-medium">
              <div className="col-span-6">Exercise</div>
              <div className="col-span-3 text-center">Sets</div>
              <div className="col-span-3 text-center">Reps</div>
            </div>
            {currentExercises.map((ex, i) => (
              <motion.div
                key={ex.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="grid grid-cols-12 gap-2 px-4 py-3 border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
              >
                <div className="col-span-6 text-sm text-white/80">{ex.name}</div>
                <div className="col-span-3 text-center text-sm text-white/50">{ex.sets}</div>
                <div className="col-span-3 text-center text-sm text-white/50">{ex.reps}</div>
              </motion.div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// Main Tools Section
export default function ToolsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTool, setActiveTool] = useState(0);

  const tools = [
    { name: 'AI Assistant', component: AIChatbot },
    { name: 'BMI Calculator', component: BMICalculator },
    { name: 'Calorie Calc', component: CalorieCalculator },
    { name: 'Workout Planner', component: WorkoutPlanner },
  ];

  const ActiveComponent = tools[activeTool].component;

  return (
    <section id="tools" className="relative py-32 px-4 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-neon-purple/3 rounded-full blur-[200px] pointer-events-none" />

      <div ref={ref} className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">Smart Tools</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="text-white">Fitness </span>
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Toolkit
            </span>
          </h2>
          <p className="mt-6 text-white/40 max-w-2xl mx-auto text-lg">
            AI-powered tools designed to optimize every aspect of your fitness journey.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-strong rounded-3xl p-6 md:p-8"
        >
          {/* Tool Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
            {tools.map((tool, i) => (
              <button
                key={tool.name}
                onClick={() => setActiveTool(i)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeTool === i
                    ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 text-white'
                    : 'bg-white/5 border border-white/5 text-white/40 hover:text-white/60 hover:bg-white/8'
                }`}
              >
                {i === 0 && <Bot className="w-4 h-4" />}
                {i === 1 && <Calculator className="w-4 h-4" />}
                {i === 2 && <Flame className="w-4 h-4" />}
                {i === 3 && <Activity className="w-4 h-4" />}
                {tool.name}
              </button>
            ))}
          </div>

          {/* Active Tool Content */}
          <motion.div
            key={activeTool}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ActiveComponent />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}