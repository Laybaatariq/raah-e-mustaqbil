import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { studentAPI } from '../services/api';

const ScholarshipBanner = () => {
  const { isAuthenticated, user } = useAuth();
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    if (isAuthenticated && user?.role === 'student') {
      studentAPI.getScholarshipAlert()
        .then(({ data }) => { if (data.showBanner) setAlert(data); })
        .catch(() => {});
    }
  }, [isAuthenticated, user]);

  if (!alert?.showBanner) return null;

  return (
    <div className="scholarship-banner">
      <span style={{ marginRight: '0.5rem' }}>🏆</span>
      {alert.message}
    </div>
  );
};

export default ScholarshipBanner;
