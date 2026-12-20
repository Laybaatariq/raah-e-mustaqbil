import api from './api';

export async function getPrograms(filters) {
  const { data } = await api.get('/programs', { params: filters });
  return data;
}

export async function getProgramOptions() {
  const { data } = await api.get('/programs/options');
  return data;
}