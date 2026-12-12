import React from 'react';
import PublicLayout from '../../components/layout/PublicLayout';
import Button from '../../components/ui/Button';

const steps = [
  { n: '01', title: 'Tell us about yourself.', detail: 'Where you are in your studies, what you enjoy, and how you want your future to look. Five minutes, no pressure.' },
  { n: '02', title: 'Let your personalized guidance path take shape.', detail: 'Our guidance engine combines your academic profile with your interests to build career matches, university shortlists and academic plans.' },
  { n: '03', title: 'Move forward with a clear plan.', detail: 'Every recommendation maps to a next step — a program to consider, a skill to learn, a deadline to track.' },
];

const journey = ['Profile', 'Interests', 'Career', 'University', 'Plan', 'Future'];

export default function HowItWorksPage() {
  return (
    <PublicLayout>
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="kicker justify-center mb-3">How it works</p>
            <h1 className="font-manrope font-extrabold text-3xl sm:text-4xl text-forest text-balance">
              Three steps toward a clearer direction.
            </h1>
            <p className="mt-4 text-muted text-lg max-w-xl mx-auto">
              You come with questions. We help you turn them into a path — one decision at a time.
            </p>

            {/* Journey progress (replaces the removed PathProgress component) */}
            <div className="mt-10 max-w-2xl mx-auto hidden md:flex items-start">
              {journey.map((label, i) => (
                <div key={label} className="flex-1 flex flex-col items-center relative">
                  {i > 0 && (
                    <span
                      className="absolute top-4 right-1/2 w-full h-px bg-[var(--border-line)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center bg-[var(--primary-green)] text-white">
                    {i + 1}
                  </span>
                  <span className="mt-2 text-xs text-[var(--text-secondary)]">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.n} className="card p-6 sm:p-8 flex gap-5 items-start">
                <span className="font-manrope font-extrabold text-2xl text-sage-soft leading-none pt-1">{s.n}</span>
                <div>
                  <h2 className="font-manrope font-bold text-xl text-forest">{s.title}</h2>
                  <p className="mt-2 text-muted leading-relaxed">{s.detail}</p>
                </div>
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