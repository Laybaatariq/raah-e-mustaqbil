import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AppLayout from '../components/layout/AppLayout';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import { History, Calendar, Clock, Filter, Search } from '../components/ui/icons';

const categories = ['All', 'Career', 'University', 'FYP', 'Academic', 'Jobs'];

export default function HistoryPage() {
  const { history } = useApp();
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = (active === 'All' ? history : history.filter(h => h.category === active))
    .filter(h =>
      !search ||
      h.title?.toLowerCase().includes(search.toLowerCase()) ||
      h.summary?.toLowerCase().includes(search.toLowerCase())
    );

  const demoHistory = history.length === 0 ? [
    {
      id: 'demo-1',
      category: 'Career',
      title: 'Career Discovery — Round 1',
      date: '2026-08-05',
      summary: 'Identified Software Engineer (94% match) and 3 alternatives.',
      result: 'Career Report',
    },
    {
      id: 'demo-2',
      category: 'University',
      title: 'University Match — Engineering',
      date: '2026-08-03',
      summary: 'Matched to 7 universities including NUST and FAST.',
      result: 'University Results',
    },
    {
      id: 'demo-3',
      category: 'FYP',
      title: 'FYP Topic Generator',
      date: '2026-07-28',
      summary: 'Generated 4 project ideas based on AI/ML interests.',
      result: 'FYP Results',
    },
    {
      id: 'demo-4',
      category: 'Jobs',
      title: 'Job Hunter Search',
      date: '2026-07-20',
      summary: 'Matched 12 job opportunities based on your skills and career goals.',
      result: 'Jobs',
    },
  ] : history;

  const display = (active === 'All' ? demoHistory : demoHistory.filter(h => h.category === active))
    .filter(h =>
      !search ||
      h.title?.toLowerCase().includes(search.toLowerCase()) ||
      h.summary?.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-manrope font-bold text-2xl text-forest mb-1">History</h1>
            <p className="text-muted">Previous recommendations and interactions.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search history..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input pl-9 pr-3 py-2 text-sm focus:ring-1 focus:ring-[var(--primary-green)]"
              />
              <Search size={14} className="absolute left-2.5 top-2.5 text-muted" />
            </div>
            <Button variant="ghost" size="sm">
              <Filter size={15} />
            </Button>
          </div>
        </div>

        <div className="border-b border-line mb-6">
          <nav className="flex gap-1 overflow-x-auto">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  active === c
                    ? 'border-sage text-sage'
                    : 'border-transparent text-muted hover:text-forest'
                }`}
              >
                {c}
              </button>
            ))}
          </nav>
        </div>

        {display.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 bg-sage-pale/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock size={26} className="text-sage" />
            </div>
            <h3 className="font-manrope font-semibold text-lg text-forest mb-2">No history yet.</h3>
            <p className="text-muted mb-5 max-w-md mx-auto">
              Your past recommendations and interactions will appear here as you use the platform.
            </p>
            <Button to="/dashboard" variant="primary" size="sm">
              Back to Dashboard
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {display.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: i * 0.03 }}
                className="card p-4 hover:shadow-card-hover transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-sage-pale/30 rounded-lg flex items-center justify-center shrink-0">
                      <History size={18} className="text-sage" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 bg-sage-pale/50 text-sage text-xs font-medium rounded-full">
                          {entry.category}
                        </span>
                        <span className="text-xs text-muted flex items-center gap-1">
                          <Calendar size={11} />
                          {entry.date}
                        </span>
                      </div>
                      <h3 className="font-manrope font-semibold text-forest">{entry.title}</h3>
                      <p className="text-muted text-sm mt-1">{entry.summary}</p>
                      {entry.result && (
                        <span className="text-xs text-sage mt-2 flex items-center gap-1">
                          Result: {entry.result}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button variant="secondary" size="sm">
                    View
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
