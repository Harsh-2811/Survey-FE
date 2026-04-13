import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle, AlertCircle, FileX } from 'lucide-react';
import { Button, Spinner } from '@/components/ui';
import { surveysApi, responsesApi } from '@/api';
import QuestionRenderer from '../components/QuestionRenderer';

const STATUS = {
  LOADING: 'loading',
  READY: 'ready',
  SUBMITTING: 'submitting',
  SUCCESS: 'success',
  CLOSED: 'closed',
  NOT_FOUND: 'not_found',
  ERROR: 'error',
};

function getOrCreateSession(shareId) {
  const key = `survey_session_${shareId}`;
  let session = localStorage.getItem(key);
  if (!session) {
    session = crypto.randomUUID();
    localStorage.setItem(key, session);
  }
  return session;
}

export default function PublicSurveyPage() {
  const { shareId } = useParams();
  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState({});
  const [status, setStatus] = useState(STATUS.LOADING);
  const [validationErrors, setValidationErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const respondentSession = useMemo(() => getOrCreateSession(shareId), [shareId]);

  const fetchSurvey = useCallback(async () => {
    try {
      const { data } = await surveysApi.getPublic(shareId);
      setSurvey(data);
      setStatus(STATUS.READY);
    } catch (err) {
      const code = err.response?.status;
      if (code === 404) {
        setStatus(STATUS.NOT_FOUND);
      } else if (code === 403) {
        setStatus(STATUS.CLOSED);
      } else {
        setStatus(STATUS.ERROR);
      }
    }
  }, [shareId]);

  useEffect(() => {
    fetchSurvey();
  }, [fetchSurvey]);

  function handleAnswerChange(questionId, value) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (validationErrors[questionId]) {
      setValidationErrors((prev) => {
        const next = { ...prev };
        delete next[questionId];
        return next;
      });
    }
  }

  function validate() {
    const errors = {};
    const questions = survey?.questions || [];
    for (const q of questions) {
      if (!q.is_required) continue;
      const answer = answers[q.id];
      if (answer == null || answer === '' || (Array.isArray(answer) && answer.length === 0)) {
        errors[q.id] = 'This question is required';
      }
    }
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      const firstErrorId = Object.keys(errors)[0];
      document.getElementById(`q-${firstErrorId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setStatus(STATUS.SUBMITTING);
    try {
      const formattedAnswers = Object.entries(answers).map(([questionId, value]) => ({
        question_id: questionId,
        value,
      }));
      await responsesApi.submit(shareId, formattedAnswers, respondentSession);
      setStatus(STATUS.SUCCESS);
    } catch (err) {
      if (err.response?.status === 403) {
        setStatus(STATUS.CLOSED);
      } else {
        setSubmitError(err.response?.data?.detail || err.response?.data?.answers?.[0] || 'Failed to submit. Please try again.');
        setStatus(STATUS.READY);
      }
    }
  }

  if (status === STATUS.LOADING) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Spinner size="lg" />
      </div>
    );
  }

  if (status === STATUS.NOT_FOUND) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <FileX className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900">Survey Not Found</h1>
          <p className="text-slate-500 mt-2">This survey doesn't exist or the link is invalid.</p>
        </div>
      </div>
    );
  }

  if (status === STATUS.CLOSED) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900">Survey Closed</h1>
          <p className="text-slate-500 mt-2">This survey is no longer accepting responses.</p>
        </div>
      </div>
    );
  }

  function handleSubmitAnother() {
    const key = `survey_session_${shareId}`;
    localStorage.removeItem(key);
    setAnswers({});
    setValidationErrors({});
    setSubmitError(null);
    setStatus(STATUS.READY);
  }

  if (status === STATUS.SUCCESS) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center max-w-md">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success-50 mb-4">
            <CheckCircle className="h-8 w-8 text-success-500" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Thank You!</h1>
          <p className="text-slate-500 mt-2">
            Your response has been submitted successfully. We appreciate your time and feedback.
          </p>
          {survey?.allow_multiple_submissions && (
            <Button className="mt-4" onClick={handleSubmitAnother}>
              Submit Another Response
            </Button>
          )}
        </div>
      </div>
    );
  }

  if (status === STATUS.ERROR) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-danger-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900">Something Went Wrong</h1>
          <p className="text-slate-500 mt-2">Please try again later.</p>
          <Button className="mt-4" onClick={fetchSurvey}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const questions = survey?.questions || [];

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl border border-slate-200 p-8 mb-6">
          <h1 className="text-2xl font-bold text-slate-900">{survey.title}</h1>
          {survey.description && (
            <p className="text-slate-500 mt-2">{survey.description}</p>
          )}
          <p className="text-xs text-slate-400 mt-3">
            Fields marked with <span className="text-danger-500">*</span> are required
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {questions.map((question, index) => (
            <div key={question.id} id={`q-${question.id}`}>
              <QuestionRenderer
                question={question}
                value={answers[question.id]}
                onChange={(val) => handleAnswerChange(question.id, val)}
                index={index}
              />
              {validationErrors[question.id] && (
                <p className="text-sm text-danger-500 mt-1 ml-6">
                  {validationErrors[question.id]}
                </p>
              )}
            </div>
          ))}

          <div className="pt-4">
            {submitError && (
              <div className="mb-4 p-3 rounded-lg bg-danger-50 border border-red-200 text-sm text-red-700">
                {submitError}
              </div>
            )}
            <Button
              type="submit"
              size="lg"
              loading={status === STATUS.SUBMITTING}
              className="w-full"
            >
              Submit Response
            </Button>
          </div>
        </form>

        <p className="text-center text-xs text-slate-400 mt-8">
          Powered by Survey Platform
        </p>
      </div>
    </div>
  );
}
