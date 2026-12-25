import api from './api';

const call = async (promise) => {
  try {
    return (await promise).data;
  } catch (error) {
    throw new Error(error?.response?.data?.error || error?.message || 'Something went wrong. Please try again.');
  }
};

export const listUniversities = () => call(api.get('/practical/universities'));
export const getSelection = () => call(api.get('/practical/selection'));
export const setSelection = (universityId) => call(api.put('/practical/selection', { universityId }));

export const listApplications = () => call(api.get('/practical/applications'));
export const createApplication = (body) => call(api.post('/practical/applications', body));
export const updateApplication = (id, body) => call(api.patch(`/practical/applications/${id}`, body));
export const deleteApplication = (id) => call(api.delete(`/practical/applications/${id}`));

export const getScholarships = () => call(api.get('/practical/scholarships'));
export const refreshScholarships = () => call(api.post('/practical/scholarships/refresh'));

export const getEntryTests = () => call(api.get('/practical/entry-tests'));
export const refreshEntryTest = (key) => call(api.post(`/practical/entry-tests/${key}/refresh`));
export const askOfficial = (body) => call(api.post('/ask', body));
export const getHumraahiStatus = () => call(api.get('/ask/chat/status'));
export const sendHumraahiMessage = (body) => call(api.post('/ask/chat', body));