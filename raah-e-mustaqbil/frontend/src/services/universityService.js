import api from './api';

const fail = (error) => {
  throw new Error(error?.response?.data?.error || error?.message || 'Something went wrong. Please try again.');
};

export async function getUniversityOptions() {
  try {
    const { data } = await api.get('/universities/options');
    return data;
  } catch (error) {
    return fail(error);
  }
}

export async function matchUniversities(criteria) {
  try {
    const { data } = await api.post('/universities/match', criteria);
    return data;
  } catch (error) {
    return fail(error);
  }
}

export async function getSavedUniversities() {
  try {
    const { data } = await api.get('/universities/saved');
    return data.items;
  } catch (error) {
    return fail(error);
  }
}

export async function setUniversitySaved(id, saved) {
  try {
    if (saved) await api.put(`/universities/saved/${id}`);
    else await api.delete(`/universities/saved/${id}`);
  } catch (error) {
    return fail(error);
  }
}
