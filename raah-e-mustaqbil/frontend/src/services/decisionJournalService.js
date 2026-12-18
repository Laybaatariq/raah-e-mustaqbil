import api from './api';

function fail(error) {
  throw new Error(
    error?.response?.data?.error ||
    error?.message ||
    'Something went wrong. Please try again.'
  );
}

export async function getEntries() {
  try {
    const { data } = await api.get('/decision-journal');
    return data.items;
  } catch (error) {
    return fail(error);
  }
}

export async function createEntry(payload) {
  try {
    const { data } = await api.post('/decision-journal', payload);
    return data.item;
  } catch (error) {
    return fail(error);
  }
}

export async function updateEntry(id, payload) {
  try {
    const { data } = await api.patch(`/decision-journal/${id}`, payload);
    return data.item;
  } catch (error) {
    return fail(error);
  }
}

export async function deleteEntry(id) {
  try {
    await api.delete(`/decision-journal/${id}`);
  } catch (error) {
    return fail(error);
  }
}