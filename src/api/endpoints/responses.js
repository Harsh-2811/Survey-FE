import client from '../client';

export const responsesApi = {
  submit(shareId, answers, respondentSession) {
    return client.post(`/guest/surveys/${shareId}/submit/`, {
      answers,
      respondent_session: respondentSession,
    });
  },
};
