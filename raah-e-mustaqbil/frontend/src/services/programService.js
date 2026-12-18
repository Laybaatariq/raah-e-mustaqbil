import api from './api';

const fail = (error) => {
  throw new Error(error?.response?.data?.error || error?.message || 'Something went wrong. Please try again.');
};

export async function searchPrograms(filters, refresh = false) {
  try {
    const { data } = await api.get('/programs/search', {
      params: { ...filters, refresh: refresh ? 'true' : 'false' },
      timeout: 35000,
    });
    return data;
  } catch (error) {
    return fail(error);
  }
}

export async function getProgramOptions() {
  try {
    const { data } = await api.get('/programs/options');
    return data;
  } catch (error) {
    return fail(error);
  }
}

export async function getSavedPrograms() {
  try {
    const { data } = await api.get('/programs/saved');
    return data.items;
  } catch (error) {
    return fail(error);
  }
}

export async function saveProgram(program) {
  try {
    await api.put('/programs/saved', program);
  } catch (error) {
    return fail(error);
  }
}

export async function removeSavedProgram(id) {
  try {
    await api.delete(`/programs/saved/${id}`);
  } catch (error) {
    return fail(error);
  }
}
