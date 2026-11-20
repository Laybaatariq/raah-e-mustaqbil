import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AppLayout from '../components/layout/AppLayout';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import UniversityCard from '../components/cards/UniversityCard';
import CareerCard from '../components/cards/CareerCard';
import JobCard from '../components/cards/JobCard';
import FYPCard from '../components/cards/FYPCard';
import { Bookmark, Compass, Briefcase, FlaskConical, GraduationCap } from '../components/ui/icons';

const SavedPage = () => {
  const { saved, notifySaved } = useApp();
  const [active, setActive] = useState('careers');

  const tabs = [
    { id: 'careers', label: 'Careers', icon: Compass, count: (saved.careers || []).length },
    { id: 'universities', label: 'Universities', icon: GraduationCap, count: (saved.universities || []).length },
    { id: 'fyp', label: 'FYP Topics', icon: FlaskConical, count: (saved.fyp || []).length },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, count: (saved.jobs || []).length },
  ];

  const renderEmpty = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-16 card p-8"
    >
      <div className="w-16 h-16 bg-[var(--soft-green,#E7EEE8)] rounded-2xl flex items-center justify-center mx-auto mb-4 text-[var(--primary-green,#536B5B)]">
        <Bookmark size={26} />
      </div>
      <h3 className="font-manrope font-bold text-lg text-[var(--text-main)] mb-1.5">Your shortlist is empty.</h3>
      <p className="text-xs text-[var(--text-secondary)] mb-6 max-w-md mx-auto leading-relaxed">
        Save recommendations while exploring careers, universities, and project ideas to build your personal library.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Button to="/career" variant="primary" size="sm">Start Career Discovery</Button>
        <Button to="/universities" variant="secondary" size="sm">Find Universities</Button>
      </div>
    </motion.div>
  );

  const removeHandler = (type, id) => {
    const item = (saved[type] || []).find(i => i.id === id);
    if (item) notifySaved(type, item);
  };

  const renderList = () => {
    const items = saved[active] || [];
    if (items.length === 0) return renderEmpty();

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => {
          if (active === 'careers') return (
            <CareerCard key={item.id} career={item} onSave={() => removeHandler('careers', item.id)} />
          );
          if (active === 'universities') return (
            <UniversityCard key={item.id} university={item} onSave={() => removeHandler('universities', item.id)} />
          );
          if (active === 'fyp') return (
            <FYPCard key={item.id} project={item} onSave={() => removeHandler('fyp', item.id)} />
          );
          if (active === 'jobs') return (
            <JobCard key={item.id} job={item} onSave={() => removeHandler('jobs', item.id)} />
          );
          return null;
        })}
      </div>
    );
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-7">
          <p className="kicker mb-1">My Library</p>
          <h1 className="font-manrope font-extrabold text-2xl sm:text-3xl text-[var(--text-main)]">Saved Recommendations</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">Bookmarked careers, university admissions, and FYP topics.</p>
        </div>

        <div className="border-b border-[var(--border-line)] mb-6">
          <nav className="flex gap-2 overflow-x-auto" aria-label="Saved category tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-colors ${
                  active === tab.id
                    ? 'border-[var(--primary-green,#536B5B)] text-[var(--primary-green,#536B5B)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                <tab.icon size={15} />
                <span>{tab.label}</span>
                <span className="bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {renderList()}
      </div>
    </AppLayout>
  );
};

export default SavedPage;
