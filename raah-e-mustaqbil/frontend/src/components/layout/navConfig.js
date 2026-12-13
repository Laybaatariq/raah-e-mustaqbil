// Single source of truth for the sidebar, the top-bar search and the app routes.
// `icon` is a key from NavIcon.jsx. `isNew` shows the small "New" badge.

export const navGroups = [
  {
    id: 'main',
    title: null, // Dashboard sits above the first group, without a heading
    items: [{ label: 'Dashboard', to: '/dashboard', icon: 'dashboard' }],
  },
  {
    id: 'discover',
    title: 'Discover',
    items: [
      { label: 'Career Discovery', to: '/career', icon: 'compass' },
      { label: 'University Match', to: '/universities', icon: 'university' },
      { label: 'University Programs', to: '/programs', icon: 'cap' },
      { label: 'Career Opportunities', to: '/jobs', icon: 'briefcase' },
    ],
  },
  {
    id: 'planning',
    title: 'Planning',
    items: [
      { label: 'Future Pathways', to: '/future-pathways', icon: 'route' },
      { label: 'Skill Gap Analysis', to: '/skill-gap', icon: 'gauge' },
      { label: 'Career-to-Action Plan', to: '/action-plan', icon: 'checklist', isNew: true },
      { label: 'Academic Planner', to: '/academic', icon: 'calendar' },
      { label: 'Journey', to: '/journey', icon: 'signpost' },
    ],
  },
  {
    id: 'admissions',
    title: 'Admissions',
    items: [
      { label: 'Admission Command Center', to: '/admissions', icon: 'clipboard', isNew: true },
      { label: 'Merit Simulator', to: '/merit-simulator', icon: 'calculator', isNew: true },
      { label: 'Scholarship Tracker', to: '/scholarships', icon: 'award', isNew: true },
      { label: 'NTS / NAT / ECAT Calendar', to: '/test-calendar', icon: 'calendarClock', isNew: true },
    ],
  },
  {
    id: 'research',
    title: 'Research',
    items: [{ label: 'Project & Research Studio', to: '/research', icon: 'flask' }],
  },
  {
    id: 'workspace',
    title: 'Workspace',
    items: [
      { label: 'Saved Items', to: '/saved', icon: 'bookmark' },
      { label: 'Decision Log', to: '/decision-log', icon: 'notebook', isNew: true },
      { label: 'History', to: '/history', icon: 'history' },
      { label: 'Reports', to: '/reports', icon: 'file' },
    ],
  },
  {
    id: 'assistant',
    title: 'AI Assistant',
    items: [{ label: 'Humraahi', to: '/humraahi', icon: 'message' }],
  },
  {
    id: 'account',
    title: 'Account',
    items: [
      { label: 'Profile', to: '/profile', icon: 'user' },
      { label: 'Settings', to: '/settings', icon: 'settings' },
    ],
  },
];

// Pages that are reachable but not listed in the sidebar.
export const extraPages = [{ label: 'Notifications', to: '/notifications' }];

export const flatNav = navGroups.flatMap((g) =>
  g.items.map((i) => ({ ...i, group: g.title || 'Main' }))
);