import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AppLayout from '../components/layout/AppLayout';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import {
  BookmarkCheck, FileText, Globe, Calendar, Download, ExternalLink, Filter
} from '../components/ui/icons';

const categories = ['All', 'Career', 'University', 'FYP', 'Academic', 'Jobs'];

export default function ReportsPage() {
  const { reports } = useApp();
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? reports : reports.filter(r => r.type === active);

  const demoReports = reports.length === 0 ? [
    {
      id: 'demo-1',
      title: 'Career Direction Report',
      type: 'Career',
      date: '2026-08-05',
      description: 'Based on your interests in technology and problem-solving.',
      status: 'completed',
    },
    {
      id: 'demo-2',
      title: 'University Shortlist',
      type: 'University',
      date: '2026-08-03',
      description: '5 universities matched to your aggregate of 78.5%.',
      status: 'completed',
    },
    {
      id: 'demo-3',
      title: 'Academic Roadmap',
      type: 'Academic',
      date: '2026-07-28',
      description: 'Semester-by-semester plan for BS Computer Science.',
      status: 'in-progress',
    },
  ] : reports;

  const displayReports = active === 'All' ? demoReports : demoReports.filter(r => r.type === active);

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-manrope font-bold text-2xl text-forest">Your Reports</h1>
            <p className="text-muted mt-1">Generated recommendations and documents saved during your journey.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5 p-1 bg-white border border-line rounded-md">
              {categories.map(c => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                    active === c
                      ? 'bg-sage text-white'
                      : 'text-muted hover:text-forest'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <Button variant="secondary" size="sm">
              <Filter size={15} /> Filter
            </Button>
          </div>
        </div>

        {displayReports.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white rounded-xl border border-line"
          >
            <div className="w-16 h-16 bg-sage-pale/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText size={28} className="text-sage" />
            </div>
            <h3 className="font-manrope font-semibold text-lg text-forest mb-2">No reports yet</h3>
            <p className="text-muted mb-5 max-w-md mx-auto">
              Reports are generated as you complete career discovery, university matching, and academic planning.
            </p>
            <Button to="/career" variant="primary" size="sm">
              Start Career Discovery
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {displayReports.map((report, i) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: i * 0.03 }}
                className="card p-6 hover:shadow-card-hover transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-sage-pale/30 rounded-lg flex items-center justify-center shrink-0">
                      <FileText size={22} className="text-sage" />
                    </div>
                    <div>
                      <h3 className="font-manrope font-semibold text-lg text-forest">{report.title}</h3>
                      <p className="text-muted text-sm mt-1">{report.description}</p>
                      <div className="flex items-center gap-4 mt-3 text-xs text-muted">
                        <span className="flex items-center gap-1">
                          <Calendar size={13} /> {report.date}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          report.status === 'completed'
                            ? 'bg-success-soft text-success'
                            : 'bg-warning-soft text-warning'
                        }`}>
                          {report.status === 'completed' ? 'Completed' : 'In Progress'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Download size={15} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ExternalLink size={15} />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
