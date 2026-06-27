'use client';

import { Zap, Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react';
import Link from 'next/link';

const footerLinks = [
  {
    title: 'Studio',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Team', href: '/about' },
      { name: 'Careers', href: '#' },
      { name: 'Press Info', href: '#' }
    ]
  },
  {
    title: 'Programs',
    links: [
      { name: 'Personal Coaching', href: '/programs' },
      { name: 'Class Schedule', href: '/programs' },
      { name: 'Recovery Suite', href: '/about' },
      { name: 'Corporate Wellness', href: '#' }
    ]
  },
  {
    title: 'Toolkit & Resources',
    links: [
      { name: 'AI Fitness Assistant', href: '/tools' },
      { name: 'BMI Composition', href: '/tools' },
      { name: 'Macros Breakdowns', href: '/tools' },
      { name: 'FAQ Help', href: '/contact#faq' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' }
    ]
  }
];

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
    <footer className="relative border-t border-white/5 bg-[#08080a] z-10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-orange to-brand-gold flex items-center justify-center">
                <Zap className="w-5 h-5 text-black" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black text-white tracking-wide leading-none">PRECISION</span>
                <span className="text-[9px] text-white/40 uppercase tracking-[0.25em] mt-0.5 font-bold">Fitness Studio</span>
              </div>
            </Link>
            <p className="text-white/30 text-xs leading-relaxed max-w-xs">
              The future of biometric performance is here. Experience data-driven conditioning models designed for peak metabolic efficiency.
            </p>
            <div className="flex gap-2">
              {socials.map((social) => (
                <button
                  key={social.label}
                  className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-colors group"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-white/40 group-hover:text-brand-orange transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-black mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-xs text-white/40 hover:text-brand-orange transition-colors duration-200 font-semibold"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="section-divider mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] uppercase font-bold text-white/20 tracking-wider">
            © 2026 Precision Fitness Studio. All rights reserved. Engineered for peak output.
          </p>
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-all duration-300 group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 text-white/40 group-hover:text-brand-orange transition-colors group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}