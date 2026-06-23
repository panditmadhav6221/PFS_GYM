'use client';

import { Zap, Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react';

const footerLinks = {
  Studio: ['About Us', 'Our Team', 'Careers', 'Press', 'Partners'],
  Programs: ['Personal Training', 'Group Classes', 'Corporate Wellness', 'Online Coaching', 'Sports Science'],
  Resources: ['Blog', 'Workout Plans', 'Nutrition Guide', 'FAQ', 'Support'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Refund Policy'],
};

const socials = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Youtube, label: 'YouTube' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white tracking-wide leading-none">PRECISION</span>
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] leading-none mt-0.5">Fitness Studio</span>
              </div>
            </div>
            <p className="text-white/30 text-sm leading-relaxed mb-6 max-w-xs">
              The future of fitness is here. Experience technology-driven training that delivers
              measurable, science-backed results.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <button
                  key={social.label}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-colors group"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-white/40 group-hover:text-neon-blue transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 font-semibold mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-sm text-white/30 hover:text-neon-blue transition-colors duration-200">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="section-divider mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            © 2026 Precision Fitness Studio. All rights reserved. Designed with precision.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-all duration-300 group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 text-white/40 group-hover:text-neon-blue transition-colors group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}