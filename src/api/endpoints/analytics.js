import client from '../client';

export const analyticsApi = {
  getSurveyAnalytics(surveyId) {
    return client.get(`/surveys/${surveyId}/analytics/`);
  },
};
