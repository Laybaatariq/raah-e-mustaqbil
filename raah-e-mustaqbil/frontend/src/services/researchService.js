import api from './api';

const call = async (promise) => {
  try {
    return (await promise).data;
  } catch (error) {
    throw new Error(error?.response?.data?.error || error?.message || 'Something went wrong. Please try again.');
  }
};

export const getResearchOptions = () => call(api.get('/research/options'));
export const generateIdeas = (body) => call(api.post('/research/ideas', body));
export const listSavedIdeas = () => call(api.get('/research/saved'));
export const saveIdea = (idea) => call(api.post('/research/saved', { idea }));
export const removeSavedIdea = (id) => call(api.delete(`/research/saved/${encodeURIComponent(id)}`));
export const listProjects = () => call(api.get('/research/projects'));
export const createProject = (body) => call(api.post('/research/projects', body));
export const updateProject = (id, body) => call(api.patch(`/research/projects/${id}`, body));
export const deleteProject = (id) => call(api.delete(`/research/projects/${id}`));