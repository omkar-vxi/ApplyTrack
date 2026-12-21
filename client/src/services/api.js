import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

export const applicationApi = {
  async list(params, { signal } = {}) {
    const response = await api.get('/applications', { params, signal });
    return response.data.data;
  },
  async stats({ signal } = {}) {
    const response = await api.get('/applications/stats', { signal });
    return response.data.data;
  },
  async create(application) {
    const response = await api.post('/applications', application);
    return response.data.data;
  },
  async update(id, application) {
    const response = await api.put(`/applications/${id}`, application);
    return response.data.data;
  },
  async remove(id) {
    const response = await api.delete(`/applications/${id}`);
    return response.data.data;
  },
};

export function getApiError(error) {
  return (
    error.response?.data?.error?.message ||
    (error.code === 'ECONNABORTED'
      ? 'The server took too long to respond.'
      : 'Unable to reach the ApplyTrack API. Check that the backend is running.')
  );
}
