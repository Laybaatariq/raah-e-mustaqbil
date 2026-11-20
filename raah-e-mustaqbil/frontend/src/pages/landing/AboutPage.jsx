import React from 'react';
import PublicLayout from '../../components/layout/PublicLayout';
import Button from '../../components/ui/Button';
import { Target, Shield, Users } from '../../components/ui/icons';

const values = [
  { icon: <Target size={20} />, title: 'Clear, not overwhelming', detail: 'We break a big, uncertain future into one clear next step at a time.' },
  { icon: <Shield size={20} />, title: 'Honest and contextual', detail: 'Guidance grounded in the real Pakistani education system — Matric, Intermediate, merit, entry tests and beyond.' },
  { icon: <Users size={20} />, title: 'Built for students', detail: 'Every student deserves guidance, regardless of city, school or budget.' },
];

export default function AboutPage() {
  return (
    <PublicLayout>
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="kicker justify-center mb-3">About</p>
            <h1 className="font-manrope font-extrabold text-3xl sm:text-4xl text-forest text-balance">
              Raah-e-Mustaqbil means “Path to the Future”.
            </h1>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              Raah-e-Mustaqbil AI is an AI-powered academic and career counseling platform
              designed specifically for Pakistani students — from pre-9th level through
              university and graduation.
            </p>
          </div>

          <div className="card p-7 sm:p-9 mb-8">
            <h2 className="font-manrope font-bold text-xl text-forest mb-3">Why we built this</h2>
            <p className="text-muted leading-relaxed mb-4">
              In Pakistan, a student\u2019s future too often depends on guesswork — on hearsay,
              on whoever happens to give advice, or on decisions made far too early. We wanted
              to give every student a personal guidance system that understands their stage,
              their marks and their interests, and turns them into a realistic path.
            </p>
            <p className="text-muted leading-relaxed">
              The platform is built around the Pakistani journey — Matric, Intermediate,
              ICS, FSc, ICom, entry tests, merit, universities and the final-year project —
              so the guidance feels familiar and genuinely useful.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {values.map((v) => (
              <div key={v.title} className="card p-5">
                <span className="w-10 h-10 rounded-md bg-sage-pale text-sage flex items-center justify-center mb-3">{v.icon}</span>
                <h3 className="font-manrope font-bold text-lg text-forest mb-1">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.detail}</p>
              </div>
            ))}
          </div>



          <div className="text-center mt-12">
            <Button variant="primary" size="lg" to="/register">Start Your Journey</Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}