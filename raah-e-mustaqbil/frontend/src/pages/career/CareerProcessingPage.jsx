import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from '../../components/layout/AppLayout';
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
  const [failed, setFailed] = useState('');

  useEffect(() => {
    // Opened without answers (e.g. a bookmarked URL): send the student back to the interview.
    if (!location.state?.answers) {
      navigate('/career/interview', { replace: true });
      return;
    }

    let cancelled = false;
    const answers = location.state.answers;

    const ticker = setInterval(() => {
      setVisible((v) => Math.min(v + 1, messages.length));
    }, 1100);

    careerService
      .generateReport(answers)
      .then((report) => {
        if (cancelled) return;
        clearInterval(ticker);
        addReport({
          title: `Career Map — ${report.top?.title}`,
          type: 'Career Report',
          date: new Date().toISOString(),
          data: report,
        });
        addHistory({
          category: 'Career',
          title: `Matched to ${report.top?.title}`,
          date: new Date().toISOString(),
          result: `${report.top?.match}%`,
        });
        navigate('/career/report', { state: { report } });
      })
      .catch((err) => {
        if (cancelled) return;
        clearInterval(ticker);
        console.error('[career report] failed:', err);
        setFailed(err?.response?.data?.error || 'We could not build your report. Please try again.');
      });

    return () => {
      cancelled = true;
      clearInterval(ticker);
    };
  }, []);

  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="mb-8">
          <span className="w-16 h-16 rounded-full bg-sage-pale text-sage flex items-center justify-center mx-auto">
            <Sparkles size={28} />
          </span>
        </div>

        {failed ? (
          <>
            <h1 className="font-manrope font-extrabold text-2xl text-forest">Something went wrong</h1>
            <p className="text-muted mt-2 mb-6 max-w-sm">{failed}</p>
            <div className="flex gap-3">
              <Link
                to="/career/interview"
                className="px-4 py-2 rounded-md text-sm font-semibold border border-line text-forest hover:bg-surface-elevated"
              >
                Back to interview
              </Link>
              <button
                type="button"
                onClick={() => navigate(0)}
                className="px-4 py-2 rounded-md text-sm font-semibold bg-sage text-white"
              >
                Try again
              </button>
            </div>
          </>
        ) : (
          <>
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
                      <span className="w-6 h-6 rounded-full bg-success text-white flex items-center justify-center shrink-0">
                        <Check size={13} />
                      </span>
                    ) : (
                      <span className="w-3 h-3 rounded-full border-2 border-sage border-t-transparent animate-spin shrink-0" />
                    )}
                    <span className="text-sm text-forest">{m}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}