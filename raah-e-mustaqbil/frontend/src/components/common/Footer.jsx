import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-[var(--bg-main)] border-t border-[#C9A961]/10">
      <div className="geometric-pattern" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8FA28A] to-[#6B7D66] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[var(--text-main)]">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor"/>
                </svg>
              </div>
              <div>
                <span className="font-poppins font-bold text-lg text-[var(--text-main)]">
                  Raah-e-Mustaqbil <span className="text-[#C9A961]">AI</span>
                </span>
              </div>
            </Link>
            <p className="text-sm text-[color:var(--text-main)] opacity-50 mb-4 leading-relaxed">
              Har Pakistani Student Ka Haq Hai Guidance. AI-powered academic and career guidance for Pakistani students.
            </p>
            <p className="text-xs text-[#C9A961]/40 font-nastaliq">
              راہ مستقبل اے آئی - ہر پاکستانی طالب علم کا حق ہے رہنمائی
            </p>
            {/* Social Icons */}
            <div className="flex gap-2 mt-6">
              {[
                { name: 'Facebook', icon: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                { name: 'Twitter', icon: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z' },
                { name: 'LinkedIn', icon: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z' },
                { name: 'Instagram', icon: 'M16 4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4zm-4 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.5-7.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z' },
              ].map(s => (
                <a key={s.name} href="#" className="w-9 h-9 rounded-lg bg-[#8FA28A]/20 border border-[#C9A961]/10 flex items-center justify-center text-[#C9A961]/50 hover:text-[#C9A961] hover:bg-[#C9A961]/10 hover:border-[#C9A961]/30 transition-all duration-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-[#C9A961] mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/services', label: 'Our Services' },
                { to: '/how-it-works', label: 'How It Works' },
                { to: '/dashboard', label: 'Dashboard' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-[color:var(--text-main)] opacity-50 hover:text-[#C9A961] transition-colors duration-300 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#C9A961]/30" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-poppins font-semibold text-[#C9A961] mb-4 text-sm tracking-wider uppercase">Support</h4>
            <ul className="space-y-3">
              {['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-[color:var(--text-main)] opacity-50 hover:text-[#C9A961] transition-colors duration-300 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#C9A961]/30" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-poppins font-semibold text-[#C9A961] mb-4 text-sm tracking-wider uppercase">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-[color:var(--text-main)] opacity-50">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 text-[#C9A961]/50 shrink-0">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
                support@raahemustaqbil.com
              </li>
              <li className="flex items-start gap-3 text-sm text-[color:var(--text-main)] opacity-50">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 text-[#C9A961]/50 shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                University of Education, Lahore
              </li>
              <li className="flex items-start gap-3 text-sm text-[color:var(--text-main)] opacity-50">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 text-[#C9A961]/50 shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Session 2022-2026
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--border-line)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-[color:var(--text-main)] opacity-30">
              &copy; {new Date().getFullYear()} Raah-e-Mustaqbil AI. All rights reserved.
            </div>
            <div className="text-sm text-[color:var(--text-main)] opacity-30">
              Made with <span className="text-[#FF6B6B]">&#10084;</span> for Pakistan's youth
            </div>
            <div className="text-xs text-[#C9A961]/30">
              Supervised by <span className="font-semibold text-[#C9A961]/50">Prof. Nauman Akhtar</span> | UE Lahore
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}