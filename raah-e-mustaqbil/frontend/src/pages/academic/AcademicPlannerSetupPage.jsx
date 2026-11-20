import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Select } from '../../components/ui/Input';
import ChoiceGroup from '../../components/ui/ChoiceGroup';
import { academicService } from '../../services/academicService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { ArrowRight } from '../../components/ui/icons';

export default function AcademicPlannerSetupPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { addHistory } = useApp();
  const [data, setData] = useState(null);
  const [form, setForm] = useState({ degree: '', semester: 1, careerGoal: '', skills: [] });

  useEffect(() => {
    academicService.getSetupOptions().then(setData);
  }, []);

  const submit = () => {
    if (!form.degree) { toast.warning('Select your degree', 'Choose a degree to build your roadmap.'); return; }
    addHistory({ category: 'Academic', title: `Planned ${form.degree} roadmap`, date: new Date().toISOString(), result: 'ready' });
    navigate('/academic/roadmap', { state: { prefs: form } });
  };

  return (
    <AppLayout>
      <PageHeader
        kicker="Job Hunter"
        title="Set up your plan."
        subtitle="We'll map your degree into semesters you can actually follow."
        breadcrumb={[{ label: 'Job Hunter', to: '/jobs' }, { label: 'Setup' }]}
      />

      {data && (
        <div className="max-w-2xl space-y-6">
          <Card className="p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select label="Your degree" value={form.degree} onChange={(e) => setForm((f) => ({ ...f, degree: e.target.value }))}>
                <option value="">Select your degree…</option>
                {data.degrees.map((d) => <option key={d} value={d}>{d}</option>)}
              </Select>
              <Select label="Current semester" value={form.semester} onChange={(e) => setForm((f) => ({ ...f, semester: Number(e.target.value) }))}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>Semester {n}</option>)}
              </Select>
            </div>

            <div className="mt-6">
              <Select label="Career goal" value={form.careerGoal} onChange={(e) => setForm((f) => ({ ...f, careerGoal: e.target.value }))}>
                <option value="">Select a goal…</option>
                {data.goals.map((g) => <option key={g} value={g}>{g}</option>)}
              </Select>
            </div>

            <div className="mt-6">
              <p className="label mb-2">Skills you already have (optional)</p>
              <ChoiceGroup multi options={data.skills.map((s) => ({ value: s, label: s }))} value={form.skills} onChange={(v) => setForm((f) => ({ ...f, skills: v }))} columns={2} />
            </div>

            <div className="flex justify-end mt-8">
              <Button variant="primary" size="lg" onClick={submit}>
                Create my roadmap <ArrowRight size={15} />
              </Button>
            </div>
          </Card>
        </div>
      )}
    </AppLayout>
  );
}