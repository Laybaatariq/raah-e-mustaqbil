import React from 'react';
import PublicLayout from '../../components/layout/PublicLayout';
import ServiceCard from '../../components/cards/ServiceCard';
import Button from '../../components/ui/Button';
import {
  Compass, GraduationCap, FlaskConical, Briefcase, ArrowRight,
} from '../../components/ui/icons';

const services = [
  {
    icon: <Compass size={22} />,
    title: 'Career Discovery',
    description: 'A guided interview maps your subjects, results and interests to careers that actually fit — with the demand, skills and salary context that matter in Pakistan.',
    to: '/career',
  },
  {
    icon: <GraduationCap size={22} />,
    title: 'University Match',
    description: 'Compare universities by your aggregate, program, city, budget and entry test. See merit context and application deadlines before you apply.',
    to: '/universities',
  },
  {
    icon: <Briefcase size={22} />,
    title: 'Job Hunter',
    description: 'Discover and scrape jobs from top job websites in Pakistan tailored to your skills and degree.',
    to: '/jobs',
  },
  {
    icon: <FlaskConical size={22} />,
    title: 'FYP Guide',
    description: 'Turn your interests into practical final-year project ideas, complete with problem statements, modules, tech stacks, datasets and a development roadmap.',
    to: '/fyp',
  },
];

const steps = ['Profile', 'Analysis', 'Match', 'Roadmap'];

export default function ServicesPage() {
  return (
    <PublicLayout>
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="kicker justify-center mb-3">Explore</p>
            <h1 className="font-manrope font-extrabold text-3xl sm:text-4xl text-forest text-balance">
              One platform. Every stage of your journey.
            </h1>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              Four guidance tools that work together — so the career you discover points
              to the university you apply to and the plan you follow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((s) => (
              <div key={s.title} className="card card-hover p-7 flex flex-col">
                <span className="w-12 h-12 rounded-md bg-sage-pale text-sage flex items-center justify-center mb-5">
                  {s.icon}
                </span>
                <h2 className="font-manrope font-bold text-xl text-forest mb-2">{s.title}</h2>
                <p className="text-sm text-muted leading-relaxed flex-1">{s.description}</p>
                <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
                  <span className="text-xs text-muted-soft">Personalized for your profile</span>
                  <Button variant="secondary" size="sm" to={s.to}>
                    Open <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="kicker justify-center mb-3">Start anywhere</p>
            <h2 className="section-title">Your path ties it all together.</h2>
            <p className="section-subtitle max-w-xl mx-auto mt-3 mb-8">
              Everything you explore is saved to your library, so you can compare, revisit and decide at your own pace.
            </p>
            <Button variant="primary" size="lg" to="/register">Start Your Journey</Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}