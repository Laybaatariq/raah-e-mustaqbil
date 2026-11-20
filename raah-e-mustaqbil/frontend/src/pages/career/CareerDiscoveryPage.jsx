import React from 'react';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PathProgress from '../../components/path/PathProgress';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Compass } from '../../components/ui/icons';

const steps = ['Profile', 'Analysis', 'Career Match', 'Roadmap'];

export default function CareerDiscoveryPage() {
  const { reports } = useApp();
  const existing = reports.find((r) => r.type === 'Career Report');

  return (
    <AppLayout>
      <PageHeader
        kicker="Career Discovery"
        title="Let's understand you first."
        subtitle="There are no right or wrong answers. Your responses help us understand what kind of future fits you."
        breadcrumb={[{ label: 'Career Discovery' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 sm:p-8">
            <p className="kicker mb-4">01 · 05</p>
            <h2 className="font-manrope font-bold text-2xl text-forest">A short conversation, not a test.</h2>
            <p className="text-muted mt-3 leading-relaxed">
              We'll ask about the subjects you enjoy, your academic results, the kind of work that
              interests you, what you do outside academics, and the future you imagine.
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
                'What subjects do you enjoy?',
                'What are your academic results?',
                'What type of work interests you?',
                'What do you enjoy outside academics?',
                'What kind of future do you imagine for yourself?',
              ].map((q, i) => (
                <li key={q} className="flex items-center gap-3 text-sm text-forest">
                  <span className="path-node w-6 h-6 border border-line text-muted-soft text-[10px] font-bold shrink-0">{i + 1}</span>
                  {q}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" to="/career/interview">
                Begin the interview <ArrowRight size={16} />
              </Button>
              {existing && (
                <Button variant="secondary" size="lg" to="/career/report">
                  View your last report
                </Button>
              )}
            </div>
          </Card>
        </div>

        <div>
          <Card className="p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted mb-4">Your path</p>
            <PathProgress steps={steps} currentIndex={0} />
            <div className="mt-6 pt-5 border-t border-line">
              <p className="flex items-center gap-2 text-xs text-muted">
                <Compass size={14} className="text-sage shrink-0" />
                Takes about 5 minutes. You can skip and return anytime.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}