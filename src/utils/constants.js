export const API_BASE_URL = '/api';

export const SURVEY_STATUS = {
  DRAFT: 'draft',
  ACTIVE: 'active',
  CLOSED: 'closed',
};

export const SURVEY_STATUS_LABELS = {
  [SURVEY_STATUS.DRAFT]: 'Draft',
  [SURVEY_STATUS.ACTIVE]: 'Active',
  [SURVEY_STATUS.CLOSED]: 'Closed',
};

export const SURVEY_STATUS_TRANSITIONS = {
  [SURVEY_STATUS.DRAFT]: [SURVEY_STATUS.ACTIVE],
  [SURVEY_STATUS.ACTIVE]: [SURVEY_STATUS.CLOSED],
  [SURVEY_STATUS.CLOSED]: [],
};

export const QUESTION_TYPES = {
  TEXT: 'text',
  SINGLE_CHOICE: 'single_choice',
  MULTIPLE_CHOICE: 'multiple_choice',
  RATING: 'rating',
};

export const QUESTION_TYPE_LABELS = {
  [QUESTION_TYPES.TEXT]: 'Text',
  [QUESTION_TYPES.SINGLE_CHOICE]: 'Single Choice',
  [QUESTION_TYPES.MULTIPLE_CHOICE]: 'Multiple Choice',
  [QUESTION_TYPES.RATING]: 'Rating',
};

export const RATING_MAX = 5;

export const TOKEN_KEY = 'survey_access_token';
export const REFRESH_TOKEN_KEY = 'survey_refresh_token';
export const ORG_KEY = 'survey_org_id';
