import client from '../client';

export const questionsApi = {
  list(surveyId) {
    return client.get(`/surveys/${surveyId}/questions/`);
  },

  create(surveyId, data) {
    return client.post(`/surveys/${surveyId}/questions/`, data);
  },

  update(surveyId, questionId, data) {
    return client.patch(`/surveys/${surveyId}/questions/${questionId}/`, data);
  },

  delete(surveyId, questionId) {
    return client.delete(`/surveys/${surveyId}/questions/${questionId}/`);
  },

  reorder(surveyId, orderedIds) {
    return client.post(`/surveys/${surveyId}/questions/reorder/`, { ordered_ids: orderedIds });
  },
};
