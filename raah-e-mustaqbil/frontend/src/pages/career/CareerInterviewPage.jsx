import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import CounselorLayout from '../../components/chat/CounselorLayout';
import AiMessage from '../../components/chat/AiMessage';
import StudentMessage from '../../components/chat/StudentMessage';
import ChoiceGroup from '../../components/ui/ChoiceGroup';
import Button from '../../components/ui/Button';
import { LoadingState } from '../../components/ui/LoadingState';
import { careerService } from '../../services/careerService';
import { useApp } from '../../context/AppContext';
import { ArrowRight } from '../../components/ui/icons';

const steps = ['Profile', 'Analysis', 'Career Match', 'Roadmap'];

export default function CareerInterviewPage() {
  const navigate = useNavigate();
  const { addHistory } = useApp();
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [lastAnswer, setLastAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [advancing, setAdvancing] = useState(false);

  useEffect(() => {
    careerService.getQuestions().then(({ questions: q }) => {
      setQuestions(q);
      setLoading(false);
    });
  }, []);

  const q = questions[idx];

  const handleAnswer = (value) => {
    if (!q) return;
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
    setLastAnswer(typeof value === 'string' ? value : value.join(', '));
  };

  const next = () => {
    if (idx < questions.length - 1) {
      setAdvancing(true);
      setTimeout(() => {
        setIdx((i) => i + 1);
        setLastAnswer('');
        setAdvancing(false);
      }, 500);
    } else {
      addHistory({ category: 'Career', title: 'Career interview completed', date: new Date().toISOString(), result: 'ready' });
      navigate('/career/processing', { state: { answers } });
    }
  };

  if (loading) return <AppLayout><LoadingState label="Preparing your questions…" /></AppLayout>;

  return (
    <AppLayout>
      <CounselorLayout
        title="Career Discovery"
        subtitle="A guided conversation"
        steps={steps}
        currentStep={Math.min(idx, 3)}
      >
        <AiMessage
          title={`Question ${idx + 1} of ${questions.length}`}
          sections={[
            { title: 'What I understand', content: 'We tailor this to your stage and interests so the result is realistic.' },
            { title: 'Why this matters', content: q.subtitle },
          ]}
        >
          <p className="font-manrope font-bold text-lg text-forest">{q.title}</p>
        </AiMessage>

        {lastAnswer && <StudentMessage>{lastAnswer}</StudentMessage>}

        {!lastAnswer ? (
          <div className="max-w-2xl">
            {q.type === 'multi' ? (
              <ChoiceGroup
                multi
                options={q.options.map((o) => ({ value: o, label: o }))}
                value={answers[q.id] || []}
                onChange={handleAnswer}
                columns={2}
              />
            ) : (
              <ChoiceGroup
                options={q.options.map((o) => ({ value: o, label: o }))}
                value={answers[q.id] || ''}
                onChange={handleAnswer}
                columns={2}
              />
            )}
          </div>
        ) : (
          <div className="flex items-center gap-3 max-w-2xl">
            <Button variant="primary" size="md" onClick={next} loading={advancing}>
              {idx < questions.length - 1 ? 'Next question' : 'Analyze my profile'} <ArrowRight size={15} />
            </Button>
            <span className="text-xs text-muted">{`${idx + 1} / ${questions.length} answered`}</span>
          </div>
        )}
      </CounselorLayout>
    </AppLayout>
  );
}