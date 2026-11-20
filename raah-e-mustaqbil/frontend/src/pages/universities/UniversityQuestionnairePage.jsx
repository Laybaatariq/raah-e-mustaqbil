import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Select, Input } from '../../components/ui/Input';
import { universityService } from '../../services/universityService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { ArrowRight, ArrowLeft } from '../../components/ui/icons';

export default function UniversityQuestionnairePage() {
  const navigate = useNavigate();
  const { addHistory } = useApp();
  const toast = useToast();
  const [data, setData] = useState(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ field: '', city: '', aggregate: '', matricMarks: '', interMarks: '', entryTest: '', budget: '' });

  useEffect(() => {
    universityService.getQuestionnaire().then(setData);
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validStep = () => {
    if (step === 0) return form.field !== '';
    if (step === 1) return form.aggregate !== '' || (form.matricMarks !== '' && form.interMarks !== '');
    return true;
  };

  const next = () => {
    if (!validStep()) { toast.warning('Nearly there', 'Please fill the required fields.'); return; }
    if (step < 2) setStep((s) => s + 1);
    else {
      const prefs = {
        field: form.field,
        city: form.city || undefined,
        aggregate: Number(form.aggregate) || 0,
        budget: form.budget || undefined,
        entryTest: form.entryTest,
      };
      addHistory({ category: 'University', title: `Matched universities for ${form.field}`, date: new Date().toISOString(), result: 'ready' });
      navigate('/universities/results', { state: { prefs } });
    }
  };

  const stepsLabels = ['Program & location', 'Your marks', 'Budget & start'];

  return (
    <AppLayout>
      <PageHeader
        kicker="University Match"
        title="Tell us about your application."
        subtitle="A few details let us estimate how you compare."
        breadcrumb={[{ label: 'University Match', to: '/universities' }, { label: 'Questionnaire' }]}
      />

      <div className="max-w-2xl">
        <div className="flex items-center gap-2 mb-6">
          {stepsLabels.map((label, i) => (
            <React.Fragment key={label}>
              <div className={`flex items-center gap-2 text-xs font-semibold ${i === step ? 'text-sage' : i < step ? 'text-success' : 'text-muted-soft'}`}>
                <span className={`path-node w-6 h-6 border text-[10px] font-bold ${i === step ? 'border-sage text-sage' : i < step ? 'border-success text-success' : 'border-line text-muted-soft'}`}>{i + 1}</span>
                <span className="hidden sm:inline">{label}</span>
              </div>
              {i < stepsLabels.length - 1 && <span className="flex-1 h-px bg-line" />}
            </React.Fragment>
          ))}
        </div>

        {data && (
          <Card className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
                {step === 0 && (
                  <div className="space-y-5">
                    <Select label="Field of study" value={form.field} onChange={set('field')}>
                      <option value="">Select your field…</option>
                      {data.fields.map((f) => <option key={f} value={f}>{f}</option>)}
                    </Select>
                    <Select label="Preferred location" value={form.city} onChange={set('city')}>
                      <option value="">Any city</option>
                      {data.cities.map((c) => <option key={c} value={c}>{c}</option>)}
                    </Select>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input label="Matric marks (/1100)" type="number" placeholder="e.g. 1058" value={form.matricMarks} onChange={set('matricMarks')} />
                      <Input label="Intermediate marks (/1100)" type="number" placeholder="e.g. 980" value={form.interMarks} onChange={set('interMarks')} />
                    </div>
                    <Input label="Estimated aggregate (%)" type="number" placeholder="e.g. 78.5" value={form.aggregate} onChange={set('aggregate')} hint="We can estimate this from your marks above." />
                    <Select label="Entry test" value={form.entryTest} onChange={set('entryTest')}>
                      <option value="">Select if applicable…</option>
                      {data.entryTests.map((t) => <option key={t} value={t}>{t}</option>)}
                    </Select>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <Select label="Annual budget" value={form.budget} onChange={set('budget')}>
                      <option value="">Any budget</option>
                      {data.budgetTiers.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
                    </Select>
                    <div className="bg-sage-pale/60 rounded-md p-4 text-sm text-muted">
                      We'll filter by your budget and show estimated merit comparison for each university.
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mt-8">
                  <Button variant="ghost" size="md" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                    <ArrowLeft size={15} /> Back
                  </Button>
                  <Button variant="primary" size="lg" onClick={next}>
                    {step === 2 ? 'Find my matches' : 'Continue'} <ArrowRight size={15} />
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}