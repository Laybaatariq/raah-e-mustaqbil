import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Select } from '../../components/ui/Input';
import ChoiceGroup from '../../components/ui/ChoiceGroup';
import { fypService } from '../../services/fypService';
import { useApp } from '../../context/AppContext';
import { ArrowRight } from '../../components/ui/icons';

export default function FYPQuestionnairePage() {
  const navigate = useNavigate();
  const { addHistory } = useApp();
  const [data, setData] = useState(null);
  const [form, setForm] = useState({ major: '', interests: [], technology: [], difficulty: 'Any', duration: '' });

  useEffect(() => {
    fypService.getQuestions().then(setData);
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!form.major) { return; }
    addHistory({ category: 'FYP', title: `FYP ideas for ${form.major}`, date: new Date().toISOString(), result: 'ready' });
    navigate('/fyp/results', { state: { prefs: form } });
  };

  return (
    <AppLayout>
      <PageHeader
        kicker="FYP Guide"
        title="Tell us about your project."
        subtitle="Your answers shape the ideas we recommend."
        breadcrumb={[{ label: 'FYP Guide', to: '/fyp' }, { label: 'Questionnaire' }]}
      />

      {data && (
        <div className="max-w-2xl space-y-6">
          <Card className="p-6 sm:p-8">
            <Select label="Your major" value={form.major} onChange={set('major')}>
              <option value="">Select your major…</option>
              {data.majors.map((m) => <option key={m} value={m}>{m}</option>)}
            </Select>

            <div className="mt-6">
              <p className="label mb-2">Areas that interest you</p>
              <ChoiceGroup multi options={data.interests.map((o) => ({ value: o, label: o }))} value={form.interests} onChange={(v) => setForm((f) => ({ ...f, interests: v }))} columns={2} />
            </div>

            <div className="mt-6">
              <p className="label mb-2">Technology preferences</p>
              <ChoiceGroup multi options={data.technologies.map((o) => ({ value: o, label: o }))} value={form.technology} onChange={(v) => setForm((f) => ({ ...f, technology: v }))} columns={2} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <Select label="Difficulty" value={form.difficulty} onChange={set('difficulty')}>
                <option value="Any">Any</option>
                {data.difficulties.map((d) => <option key={d} value={d}>{d}</option>)}
              </Select>
              <Select label="Available duration" value={form.duration} onChange={set('duration')}>
                <option value="">Select…</option>
                {data.durations.map((d) => <option key={d} value={d}>{d}</option>)}
              </Select>
            </div>

            <div className="flex justify-end mt-8">
              <Button variant="primary" size="lg" onClick={submit} disabled={!form.major}>
                Find Project Ideas <ArrowRight size={15} />
              </Button>
            </div>
          </Card>
        </div>
      )}
    </AppLayout>
  );
}