import axios from 'axios';

const api = axios.create({ baseURL: '/api', timeout: 6000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          const { data } = await axios.post('/api/auth/refresh', { refreshToken });
          localStorage.setItem('accessToken', data.accessToken);
          original.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(original);
        } catch {
          localStorage.clear();
          window.location.href = '/';
        }
      }
    }
    return Promise.reject(error);
  }
);

/** Lightweight connectivity probe used to detect a live backend. */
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
  register: (data) => api.post('/student/register', data),
  refresh: (refreshToken) => api.post('/auth/refresh', { refreshToken }),
};

export const studentAPI = {
  register: (data) => api.post('/student/register', data),
  getProfile: () => api.get('/student/profile'),
  updateProfile: (data) => api.put('/student/profile', data),
  getCareerRecos: () => api.get('/student/recommendations/career'),
  getUniversityRecos: (marks) => api.post('/student/recommendations/university', marks),
  getShortlist: () => api.get('/student/shortlist'),
  addShortlist: (data) => api.post('/student/shortlist', data),
  removeShortlist: (id) => api.delete(`/student/shortlist/${id}`),
  compare: (items) => api.post('/student/compare', { items }),
  getFyp: () => api.get('/student/fyp'),
  getInternships: () => api.get('/student/internships'),
  getChecklist: () => api.get('/student/checklist'),
  submitFeedback: (data) => api.post('/student/feedback', data),
  getProgress: () => api.get('/student/progress'),
    getSkillGap: (career) => api.get('/student/recommendations/skill-gap', { params: { career } }),
};

export const chatAPI = {
  sendMessage: (message, conversationId, context = null) =>
    api.post('/chat/humraahi', { message, conversationId, context }),
  getRecommendations: (studentData) => api.post('/chat/recommendations', { studentData }),
  getUniversityRecommendations: (studentData) => api.post('/chat/universities', { studentData }),
  getCareerRecommendations: (studentData) => api.post('/chat/careers', { studentData }),
};

export default api;