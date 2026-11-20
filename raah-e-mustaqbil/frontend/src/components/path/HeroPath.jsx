import React from 'react';
import { motion } from 'framer-motion';
import { User, Star, GraduationCap, Compass, Search, Briefcase } from '../ui/icons';

const milestones = [
  {
    id: 'profile',
    title: 'Your Profile',
    sub: 'Who you are',
    icon: User,
    badgeBg: 'bg-[#14211B] dark:bg-[#1C2D26] text-white',
    iconColor: 'text-white',
    delay: 0.1,
  },
  {
    id: 'interests',
    title: 'Your Interests',
    sub: 'What drives you',
    icon: Star,
    badgeBg: 'bg-[#DCE6DE] dark:bg-[#1D3028] text-[#14211B] dark:text-[#8FAF9A]',
    delay: 0.2,
  },
  {
    id: 'university',
    title: 'University',
    sub: 'Find your best match',
    icon: GraduationCap,
    badgeBg: 'bg-[#DCE6DE] dark:bg-[#1D3028] text-[#14211B] dark:text-[#8FAF9A]',
    delay: 0.3,
  },
  {
    id: 'career',
    title: 'Career Direction',
    sub: 'Discover your path',
    icon: Compass,
    badgeBg: 'bg-[#DCE6DE] dark:bg-[#1D3028] text-[#14211B] dark:text-[#8FAF9A]',
    delay: 0.4,
  },
  {
    id: 'jobs',
    title: 'Job Hunter',
    sub: 'Find your dream job',
    icon: Search,
    badgeBg: 'bg-[#DCE6DE] dark:bg-[#1D3028] text-[#14211B] dark:text-[#8FAF9A]',
    delay: 0.5,
  },
  {
    id: 'future',
    title: 'Future',
    sub: 'Career & beyond',
    icon: Briefcase,
    badgeBg: 'bg-[#C9A961] dark:bg-[#D6B96A] text-[#14211B] dark:text-[#0D1713]',
    delay: 0.6,
  }
];

export default function HeroPath() {
  return (
    <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(20,33,27,0.12)] border border-[var(--border-line)] select-none bg-[var(--bg-surface)]">
      
      {/* ── Realistic Mountain Landscape Background ── */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[1.32] overflow-hidden">
        <img
          src="/mountain-journey.jpg"
          alt="Realistic Mountain Journey Path"
          className="w-full h-full object-cover object-center transform scale-[1.02] transition-transform duration-700 ease-out brightness-[0.98] contrast-[1.02] dark:brightness-[0.82] dark:contrast-[1.05]"
        />

        {/* Subtle Dark Forest Overlay for Theme Consistency */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/5 pointer-events-none dark:from-[#0D1713]/80 dark:via-[#07140F]/40 dark:to-[#07140F]/30" />

        {/* ── Desktop & Tablet Milestone Interactive Layer ── */}
        <div className="hidden sm:block absolute inset-0">
          
          {/* SVG Dotted Connectors & Road Waypoint Pins */}
          <svg viewBox="0 0 800 600" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <g className="stroke-[#14211B] dark:stroke-[#8FAF9A]" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.65">
              {/* Profile -> Lower Road */}
              <line x1="125" y1="520" x2="125" y2="565" />

              {/* Interests -> Mid-lower Road curve */}
              <line x1="340" y1="435" x2="340" y2="475" />

              {/* University -> Mid-left Road curve */}
              <line x1="330" y1="270" x2="390" y2="270" />
              <line x1="390" y1="270" x2="390" y2="335" />

              {/* Career Direction -> Mid-right Road curve */}
              <line x1="475" y1="315" x2="445" y2="315" />

              {/* Job Hunter -> Upper Road curve */}
              <line x1="510" y1="225" x2="480" y2="225" />

              {/* Future -> Summit path */}
              <line x1="495" y1="110" x2="510" y2="110" />
              <line x1="510" y1="110" x2="510" y2="160" />
            </g>

            {/* Road Waypoint Circular Dots */}
            {/* 1. Profile Waypoint */}
            <circle cx="125" cy="565" r="4.5" className="fill-[#14211B] dark:fill-[#8FAF9A] stroke-white dark:stroke-[#0D1713]" strokeWidth="2" />
            
            {/* 2. Interests Waypoint */}
            <circle cx="340" cy="475" r="4.5" className="fill-[#14211B] dark:fill-[#8FAF9A] stroke-white dark:stroke-[#0D1713]" strokeWidth="2" />

            {/* 3. University Waypoint */}
            <circle cx="390" cy="335" r="4.5" className="fill-[#14211B] dark:fill-[#8FAF9A] stroke-white dark:stroke-[#0D1713]" strokeWidth="2" />

            {/* 4. Career Waypoint */}
            <circle cx="445" cy="315" r="4.5" className="fill-[#14211B] dark:fill-[#8FAF9A] stroke-white dark:stroke-[#0D1713]" strokeWidth="2" />

            {/* 5. Job Hunter Waypoint */}
            <circle cx="480" cy="225" r="4.5" className="fill-[#14211B] dark:fill-[#8FAF9A] stroke-white dark:stroke-[#0D1713]" strokeWidth="2" />

            {/* 6. Future Waypoint */}
            <circle cx="510" cy="160" r="4.5" className="fill-[#C9A961] dark:fill-[#D6B96A] stroke-white dark:stroke-[#0D1713]" strokeWidth="2" />
          </svg>

          {/* 1. Your Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="absolute left-[3%] bottom-[8%] z-20"
          >
            <div className="bg-[#FFFFFF]/95 dark:bg-[#17251F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.10)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)] border border-[#DDE2DC] dark:border-[#2A3C34] flex items-center gap-3 transition-all hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#14211B] dark:bg-[#1C2D26] text-white flex items-center justify-center shrink-0">
                <User size={15} />
              </div>
              <div>
                <p className="font-manrope font-extrabold text-xs text-[var(--text-main)] leading-tight">Your Profile</p>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5 leading-none">Who you are</p>
              </div>
            </div>
          </motion.div>

          {/* 2. Your Interests Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="absolute left-[30%] bottom-[24%] z-20"
          >
            <div className="bg-[#FFFFFF]/95 dark:bg-[#17251F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.10)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)] border border-[#DDE2DC] dark:border-[#2A3C34] flex items-center gap-3 transition-all hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#DCE6DE] dark:bg-[#1D3028] text-[#14211B] dark:text-[#8FAF9A] flex items-center justify-center shrink-0">
                <Star size={15} />
              </div>
              <div>
                <p className="font-manrope font-extrabold text-xs text-[var(--text-main)] leading-tight">Your Interests</p>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5 leading-none">What drives you</p>
              </div>
            </div>
          </motion.div>

          {/* 3. University Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="absolute left-[20%] top-[40%] z-20"
          >
            <div className="bg-[#FFFFFF]/95 dark:bg-[#17251F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.10)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)] border border-[#DDE2DC] dark:border-[#2A3C34] flex items-center gap-3 transition-all hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#DCE6DE] dark:bg-[#1D3028] text-[#14211B] dark:text-[#8FAF9A] flex items-center justify-center shrink-0">
                <GraduationCap size={16} />
              </div>
              <div>
                <p className="font-manrope font-extrabold text-xs text-[var(--text-main)] leading-tight">University</p>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5 leading-none">Find your best match</p>
              </div>
            </div>
          </motion.div>

          {/* 4. Career Direction Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
            className="absolute left-[56%] top-[47%] z-20"
          >
            <div className="bg-[#FFFFFF]/95 dark:bg-[#17251F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.10)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)] border border-[#DDE2DC] dark:border-[#2A3C34] flex items-center gap-3 transition-all hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#DCE6DE] dark:bg-[#1D3028] text-[#14211B] dark:text-[#8FAF9A] flex items-center justify-center shrink-0">
                <Compass size={15} />
              </div>
              <div>
                <p className="font-manrope font-extrabold text-xs text-[var(--text-main)] leading-tight">Career Direction</p>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5 leading-none">Discover your path</p>
              </div>
            </div>
          </motion.div>

          {/* 5. Job Hunter Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.4 }}
            className="absolute left-[62%] top-[31%] z-20"
          >
            <div className="bg-[#FFFFFF]/95 dark:bg-[#17251F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.10)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)] border border-[#DDE2DC] dark:border-[#2A3C34] flex items-center gap-3 transition-all hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#DCE6DE] dark:bg-[#1D3028] text-[#14211B] dark:text-[#8FAF9A] flex items-center justify-center shrink-0">
                <Search size={15} />
              </div>
              <div>
                <p className="font-manrope font-extrabold text-xs text-[var(--text-main)] leading-tight">Job Hunter</p>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5 leading-none">Find your dream job</p>
              </div>
            </div>
          </motion.div>

          {/* 6. Future Card (At Mountain Summit) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.4 }}
            className="absolute left-[44%] top-[12%] z-20"
          >
            <div className="bg-[#FFFFFF]/95 dark:bg-[#17251F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.12)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)] border border-[#C9A961]/40 dark:border-[#D6B96A]/40 flex items-center gap-3 transition-all hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#C9A961] dark:bg-[#D6B96A] text-[#14211B] dark:text-[#0D1713] flex items-center justify-center shrink-0 font-bold shadow-sm">
                <Briefcase size={15} />
              </div>
              <div>
                <p className="font-manrope font-extrabold text-xs text-[var(--text-main)] leading-tight">Future</p>
                <p className="text-[10px] text-[#C9A961] dark:text-[#D6B96A] font-bold mt-0.5 leading-none">Career & beyond</p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* ── Mobile View: Structured Touch-friendly Grid Overlay ── */}
        <div className="sm:hidden absolute inset-0 p-3 flex flex-col justify-between z-20 bg-black/25 dark:bg-black/50 backdrop-blur-[2px]">
          <div className="grid grid-cols-2 gap-2">
            {milestones.map((m) => {
              const IconComp = m.icon;
              return (
                <div
                  key={m.id}
                  className="bg-[#FFFFFF]/95 dark:bg-[#17251F]/95 backdrop-blur-md p-2.5 rounded-xl shadow-sm border border-[#DDE2DC] dark:border-[#2A3C34] flex items-center gap-2"
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs ${m.badgeBg}`}>
                    <IconComp size={13} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-manrope font-bold text-[11px] text-[var(--text-main)] truncate leading-tight">{m.title}</p>
                    <p className="text-[9px] text-[var(--text-muted)] truncate leading-none mt-0.5">{m.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
