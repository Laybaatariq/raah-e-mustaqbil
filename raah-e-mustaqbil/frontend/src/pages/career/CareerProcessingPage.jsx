import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from '../../components/layout/AppLayout';
import { Spinner } from '../../components/ui/Button';
import { careerService } from '../../services/careerService';
import { useApp } from '../../context/AppContext';
import { Check, Sparkles } from '../../components/ui/icons';

const messages = [
  'Analyzing your academic profile…',
  'Comparing your interests with career paths…',
  'Building your personalized career map…',
];

export default function CareerProcessingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addReport, addHistory } = useApp();
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    const answers = location.state?.answers || {};
    const t1 = setInterval(() => {
      setVisible((v) => Math.min(v + 1, messages.length));
    }, 1100);

    careerService
      .generateReport(answers)
      .then((report) => {
        addReport({ title: `Career Map — ${report.top?.title}`, type: 'Career Report', date: new Date().toISOString(), data: report });
        addHistory({ category: 'Career', title: `Matched to ${report.top?.title}`, date: new Date().toISOString(), result: `${report.top?.match}%` });
        navigate('/career/report', { state: { report } });
      });

    return () => clearInterval(t1);
  }, []);

  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="mb-8">
          <span className="w-16 h-16 rounded-full bg-sage-pale text-sage flex items-center justify-center mx-auto">
            <Sparkles size={28} />
          </span>
        </div>
        <h1 className="font-manrope font-extrabold text-2xl text-forest">Building your career map</h1>
        <p className="text-muted mt-2 mb-8">This takes a few seconds.</p>

        <div className="w-full max-w-sm space-y-3 text-left">
          <AnimatePresence>
            {messages.slice(0, visible).map((m, i) => (
              <motion.div
                key={m}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 card px-4 py-3"
              >
                {i < visible - 1 ? (
                  <span className="w-6 h-6 rounded-full bg-success text-white flex items-center justify-center shrink-0"><Check size={13} /></span>
                ) : (
                  <Spinner className="text-sage shrink-0" />
                )}
                <span className="text-sm text-forest">{m}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
}