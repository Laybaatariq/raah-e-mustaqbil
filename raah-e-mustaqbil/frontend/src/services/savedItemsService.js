import api from './api';

function fail(error) {
  throw new Error(
    error?.response?.data?.error ||
    error?.message ||
    'Something went wrong. Please try again.'
  );
}

export async function getSavedItems() {
  try {
    const { data } = await api.get('/saved-items');
    return data.items;
  } catch (error) {
    return fail(error);
  }
}

export async function removeSavedItem(type, id) {
  try {
    await api.delete(`/saved-items/${encodeURIComponent(type)}/${encodeURIComponent(id)}`);
  } catch (error) {
    return fail(error);
  }
}

export async function saveResource(resource) {
  try {
    const { data } = await api.post('/saved-items/resources', resource);
    return data.item;
  } catch (error) {
    return fail(error);
  }
}