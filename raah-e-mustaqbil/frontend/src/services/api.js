import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({ baseURL: BASE_URL, timeout: 15000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const isAuthCall = original?.url?.includes('/auth/');

    if (error.response?.status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true;
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken });
          localStorage.setItem('accessToken', data.accessToken);
          original.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(original);
        } catch {
          localStorage.clear();
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export const healthCheck = async () => {
  try {
    const { data } = await api.get('/health');
    return data?.status === 'ok';
  } catch {
    return false;
  }
};

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (data) => api.post('/auth/register', data),
  refresh: (refreshToken) => api.post('/auth/refresh', { refreshToken }),
  logout: (refreshToken) => api.post('/auth/logout', { refreshToken }),
};

export const studentAPI = {
  getProfile: () => api.get('/student/profile'),
  updateProfile: (data) => api.put('/student/profile', data),

  getCareerQuestions: () => api.get('/student/recommendations/career/questions'),
  getCareerRecos: (answers) => api.post('/student/recommendations/career', answers),
  getCareerHistory: () => api.get('/student/recommendations/career/history'),

  getSkillGap: (career) => api.get('/student/recommendations/skill-gap', { params: { career } }),

  getFutureSimulator: (career) =>
    api.get('/student/recommendations/future-simulator', { params: career ? { career } : {} }),

  getUniversityOptions: () => api.get('/student/universities/options'),
  getUniversityOptions: () => api.get('/student/universities/options'),
  getUniversityRecos: (prefs) => api.post('/student/universities/match', prefs),
  getUniversityById: (id) => api.get(`/student/universities/${id}`),
  getUniversityById: (id) => api.get(`/student/universities/${id}`),
  getProgramOffers: (career) => api.get('/student/universities/programs', { params: { career } }),
  getShortlist: () => api.get('/student/shortlist'),
  addShortlist: (data) => api.post('/student/shortlist', data),
  removeShortlist: (id) => api.delete(`/student/shortlist/${id}`),
  compare: (items) => api.post('/student/compare', { items }),
  getFyp: () => api.get('/student/fyp'),
  getInternships: () => api.get('/student/internships'),
  getChecklist: () => api.get('/student/checklist'),
  submitFeedback: (data) => api.post('/student/feedback', data),
  getProgress: () => api.get('/student/progress'),
};

export const chatAPI = {
  sendMessage: (message, conversationId, context = null) =>
    api.post('/chat/humraahi', { message, conversationId, context }),
  getRecommendations: (studentData) => api.post('/chat/recommendations', { studentData }),
  getUniversityRecommendations: (studentData) => api.post('/chat/universities', { studentData }),
  getCareerRecommendations: (studentData) => api.post('/chat/careers', { studentData }),
};

export const settingsAPI = {
  get: () => api.get('/settings'),
  update: (settings) => api.put('/settings', settings),
};

export const notificationsAPI = {
  list: () => api.get('/notifications'),
  unreadCount: () => api.get('/notifications/unread-count'),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.patch('/notifications/read-all'),
};

export { api };
export const apiClient = api;

export default api;
