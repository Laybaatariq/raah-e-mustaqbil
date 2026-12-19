import api from './api';

export async function getHistory() {
  try {
    const { data } = await api.get('/history');
    return data.items;
  } catch (error) {
    throw new Error(
      error?.response?.data?.error ||
      error?.message ||
      'Could not load history.'
    );
  }
}