import api from './api';

export async function getReports() {
  try {
    const { data } = await api.get('/reports');
    return data.items;
  } catch (error) {
    throw new Error(
      error?.response?.data?.error ||
      error?.message ||
      'Could not load reports.'
    );
  }
}