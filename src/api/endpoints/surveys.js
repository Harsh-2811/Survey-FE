import client from '../client';

export const surveysApi = {
  list(params) {
    return client.get('/surveys/', { params });
  },

  get(id) {
    return client.get(`/surveys/${id}/`);
  },

  create(data) {
    return client.post('/surveys/', data);
  },

  update(id, data) {
    return client.patch(`/surveys/${id}/`, data);
  },

  delete(id) {
    return client.delete(`/surveys/${id}/`);
  },

  publish(id) {
    return client.post(`/surveys/${id}/publish/`);
  },

  close(id) {
    return client.post(`/surveys/${id}/close/`);
  },

  getPublic(shareId) {
    return client.get(`/guest/surveys/${shareId}/`);
  },
};
