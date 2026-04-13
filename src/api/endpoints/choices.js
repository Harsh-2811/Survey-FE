import client from '../client';

export const choicesApi = {
  list(surveyId, questionId) {
    return client.get(`/surveys/${surveyId}/questions/${questionId}/choices/`);
  },

  create(surveyId, questionId, data) {
    return client.post(`/surveys/${surveyId}/questions/${questionId}/choices/`, data);
  },

  update(surveyId, questionId, choiceId, data) {
    return client.patch(`/surveys/${surveyId}/questions/${questionId}/choices/${choiceId}/`, data);
  },

  delete(surveyId, questionId, choiceId) {
    return client.delete(`/surveys/${surveyId}/questions/${questionId}/choices/${choiceId}/`);
  },
};
