import api from './api';

export async function getOverview() {
  try {
    const { data } = await api.get('/overview');
    return data;
  } catch (error) {
    throw new Error(
      error?.response?.data?.error ||
      error?.message ||
      'Could not load your overview.'
    );
  }
}
