import React from 'react';
import PublicLayout from '../../components/layout/PublicLayout';
import Button from '../../components/ui/Button';
import PathProgress from '../../components/path/PathProgress';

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
            <div className="mt-10 max-w-2xl mx-auto hidden md:block">
              <PathProgress steps={journey} currentIndex={2} />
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