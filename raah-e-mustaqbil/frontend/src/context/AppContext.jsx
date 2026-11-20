import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { studentService } from '../services/studentService';
import { useToast } from '../components/ui/Toast';

const AppContext = createContext(null);

const savedDefaults = { careers: [], universities: [], fyp: [], jobs: [] };

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();

  const [profile, setProfile] = useState(null);
  const [saved, setSaved] = useState(savedDefaults);
  const [history, setHistory] = useState([]);
  const [reports, setReports] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const boot = async () => {
      const sessionUser = readJSON('user', null);
      const storedProfile = readJSON('profile', null);
      if (storedProfile) {
        setProfile(
          sessionUser ? { ...storedProfile, name: sessionUser.name, email: sessionUser.email } : storedProfile
        );
      } else {
        try {
          const p = await studentService.getProfile();
          setProfile(p);
          localStorage.setItem('profile', JSON.stringify(p));
        } catch {
          setProfile(null);
        }
      }
      setSaved(readJSON('app.saved', savedDefaults));
      setHistory(readJSON('app.history', []));
      setReports(readJSON('app.reports', []));
      setNotifications(readJSON('app.notifications', []));
      setReady(true);
    };
    boot();
  }, []);

  // Keep the profile's name and email in sync with the signed-in user.
  // Needed because boot runs only once, so a login after page load would otherwise keep the old profile name.
  useEffect(() => {
    if (!user) return;
    setProfile((prev) => {
      if (!prev || (prev.name === user.name && prev.email === user.email)) return prev;
      const next = { ...prev, name: user.name, email: user.email };
      localStorage.setItem('profile', JSON.stringify(next));
      return next;
    });
  }, [user]);

  useEffect(() => {
    if (ready) localStorage.setItem('app.saved', JSON.stringify(saved));
  }, [saved, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem('app.history', JSON.stringify(history));
  }, [history, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem('app.reports', JSON.stringify(reports));
  }, [reports, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem('app.notifications', JSON.stringify(notifications));
  }, [notifications, ready]);

  /* ---------- Profile ---------- */
  const updateProfile = useCallback((patch) => {
    setProfile((prev) => {
      const next = { ...(prev || {}), ...patch };
      localStorage.setItem('profile', JSON.stringify(next));
      return next;
    });
  }, []);

  const completion = useMemo(() => {
    const fields = [
      profile?.name, profile?.educationLevel, profile?.currentStudy, profile?.cgpa,
      profile?.city, (profile?.subjects?.length || 0) > 0, (profile?.interests?.length || 0) > 0,
      (profile?.careerGoals?.length || 0) > 0, (profile?.skills?.length || 0) > 0,
    ];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
  }, [profile]);

  /* ---------- Saved items ---------- */
  const isSaved = useCallback((type, id) => saved[type]?.some((i) => i.id === id) || false, [saved]);

  const toggleSaved = useCallback(
    (type, item) => {
      let added = false;
      setSaved((prev) => {
        const list = prev[type] || [];
        const exists = list.some((i) => i.id === item.id);
        const next = exists ? list.filter((i) => i.id !== item.id) : [item, ...list];
        added = !exists;
        return { ...prev, [type]: next };
      });
      return added;
    },
    []
  );

  const removeSaved = useCallback((type, id) => {
    setSaved((prev) => ({ ...prev, [type]: (prev[type] || []).filter((i) => i.id !== id) }));
  }, []);

  /* ---------- History / reports / notifications ---------- */
  const addHistory = useCallback((entry) => {
    setHistory((prev) => [{ id: Date.now(), ...entry }, ...prev].slice(0, 60));
  }, []);

  const addReport = useCallback((report) => {
    setReports((prev) => [{ id: Date.now(), ...report }, ...prev].slice(0, 40));
  }, []);

  const addNotification = useCallback((n) => {
    setNotifications((prev) => [{ id: Date.now(), read: false, ...n }, ...prev].slice(0, 40));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const notifySaved = useCallback(
    (type, item) => {
      const added = toggleSaved(type, item);
      toast?.[added ? 'success' : 'info'](
        added ? 'Saved to your library' : 'Removed from saved',
        added ? `${item.title} was added to your shortlist.` : `${item.title} was removed from your shortlist.`
      );
      return added;
    },
    [toggleSaved, toast]
  );

  return (
    <AppContext.Provider
      value={{
        ready,
        profile,
        updateProfile,
        completion,
        saved,
        isSaved,
        toggleSaved,
        notifySaved,
        removeSaved,
        history,
        addHistory,
        reports,
        addReport,
        notifications,
        addNotification,
        markAllNotificationsRead,
        markNotificationRead,
        clearNotifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);