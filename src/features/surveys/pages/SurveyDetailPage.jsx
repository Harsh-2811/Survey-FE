import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Plus,
  Copy,
  ExternalLink,
  Trash2,
  BarChart3,
} from 'lucide-react';
import { Button, Card, Modal, Spinner } from '@/components/ui';
import Header from '@/components/layout/Header';
import { surveysApi, questionsApi, choicesApi } from '@/api';
import { useToast } from '@/hooks/useToast';
import { SURVEY_STATUS } from '@/utils/constants';
import SurveyForm from '../components/SurveyForm';
import SurveyStatusBadge from '../components/SurveyStatusBadge';
import StatusTransitionButton from '../components/StatusTransitionButton';
import QuestionBuilder from '../components/QuestionBuilder';
import QuestionList from '../components/QuestionList';

export default function SurveyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [survey, setSurvey] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const [showEditSurvey, setShowEditSurvey] = useState(false);
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  const fetchSurvey = useCallback(async () => {
    try {
      const [surveyRes, questionsRes] = await Promise.all([
        surveysApi.get(id),
        questionsApi.list(id),
      ]);
      setSurvey(surveyRes.data);
      setQuestions(Array.isArray(questionsRes.data) ? questionsRes.data : questionsRes.data.results || []);
    } catch {
      toast.error('Failed to load survey');
      navigate('/surveys');
    } finally {
      setLoading(false);
    }
  }, [id, navigate, toast]);

  useEffect(() => {
    fetchSurvey();
  }, [fetchSurvey]);

  const isDraft = survey?.status === SURVEY_STATUS.DRAFT;
  const isActive = survey?.status === SURVEY_STATUS.ACTIVE;

  async function handleUpdateSurvey(data) {
    setSaving(true);
    try {
      const { data: updated } = await surveysApi.update(id, data);
      setSurvey(updated);
      setShowEditSurvey(false);
      toast.success('Survey updated');
    } catch {
      toast.error('Failed to update survey');
    } finally {
      setSaving(false);
    }
  }

  async function handleTransition(nextStatus) {
    setTransitioning(true);
    try {
      if (nextStatus === SURVEY_STATUS.ACTIVE) {
        await surveysApi.publish(id);
      } else {
        await surveysApi.close(id);
      }
      await fetchSurvey();
      toast.success(`Survey ${nextStatus === SURVEY_STATUS.ACTIVE ? 'activated' : 'closed'}`);
    } catch (err) {
      const msg = err.response?.data?.detail || 'Failed to transition survey';
      toast.error(msg);
    } finally {
      setTransitioning(false);
    }
  }

  async function saveChoices(questionId, options) {
    if (!options || options.length === 0) return;
    await Promise.all(
      options.map((text, i) =>
        choicesApi.create(id, questionId, { text, order: i + 1 }),
      ),
    );
  }

  async function syncChoices(questionId, options, existingChoices) {
    const existing = existingChoices || [];
    const deleteOps = existing.map((c) =>
      choicesApi.delete(id, questionId, c.id),
    );
    await Promise.all(deleteOps);
    await saveChoices(questionId, options);
  }

  async function handleAddQuestion(data) {
    setSaving(true);
    try {
      const { options, ...questionData } = data;
      const { data: created } = await questionsApi.create(id, questionData);
      await saveChoices(created.id, options);
      toast.success('Question added');
      setShowAddQuestion(false);
      fetchSurvey();
    } catch {
      toast.error('Failed to add question');
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateQuestion(data) {
    setSaving(true);
    try {
      const { options, ...questionData } = data;
      await questionsApi.update(id, editingQuestion.id, questionData);
      await syncChoices(editingQuestion.id, options, editingQuestion.choices);
      toast.success('Question updated');
      setEditingQuestion(null);
      fetchSurvey();
    } catch {
      toast.error('Failed to update question');
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteQuestion(questionId) {
    try {
      await questionsApi.delete(id, questionId);
      toast.success('Question deleted');
      setQuestions((prev) => prev.filter((q) => q.id !== questionId));
    } catch {
      toast.error('Failed to delete question');
    }
  }

  async function handleDeleteSurvey() {
    if (!window.confirm('Delete this survey? This action cannot be undone.')) return;
    try {
      await surveysApi.delete(id);
      toast.success('Survey deleted');
      navigate('/surveys');
    } catch {
      toast.error('Failed to delete survey');
    }
  }

  function copyShareLink() {
    if (survey?.public_token) {
      const url = `${window.location.origin}/s/${survey.public_token}`;
      navigator.clipboard.writeText(url);
      toast.success('Share link copied to clipboard');
    }
  }

  if (loading) {
    return <Spinner size="lg" className="mt-32" />;
  }

  if (!survey) return null;

  return (
    <>
      <div className="mb-6">
        <Link
          to="/surveys"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Surveys
        </Link>
      </div>

      <Header
        title={
          <div className="flex items-center gap-3">
            <span>{survey.title}</span>
            <SurveyStatusBadge status={survey.status} />
          </div>
        }
        description={survey.description}
        action={
          <div className="flex items-center gap-2">
            <StatusTransitionButton
              currentStatus={survey.status}
              onTransition={handleTransition}
              loading={transitioning}
            />
            {isDraft && (
              <Button variant="secondary" size="sm" onClick={() => setShowEditSurvey(true)}>
                Edit Details
              </Button>
            )}
            <Link to={`/analytics/${survey.id}`}>
              <Button variant="secondary" size="sm">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </Button>
            </Link>
            {isDraft && (
              <Button variant="danger" size="sm" onClick={handleDeleteSurvey}>
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        }
      />

      {isActive && survey.public_token && (
        <Card className="mb-6 bg-primary-50 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-900">Public Survey Link</p>
              <p className="text-sm text-primary-700 mt-0.5">
                {window.location.origin}/s/{survey.public_token}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={copyShareLink}>
                <Copy className="h-4 w-4" />
                Copy
              </Button>
              <Link to={`/s/${survey.public_token}`} target="_blank">
                <Button variant="secondary" size="sm">
                  <ExternalLink className="h-4 w-4" />
                  Open
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      )}

      <Card>
        <Card.Header>
          <Card.Title>Questions ({questions.length})</Card.Title>
          {isDraft && (
            <Button size="sm" onClick={() => setShowAddQuestion(true)}>
              <Plus className="h-4 w-4" />
              Add Question
            </Button>
          )}
        </Card.Header>

        <div className="mt-4">
          {questions.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <p className="text-sm">No questions yet. Add your first question to get started.</p>
            </div>
          ) : (
            <QuestionList
              questions={questions}
              onEdit={setEditingQuestion}
              onDelete={handleDeleteQuestion}
              readonly={!isDraft}
            />
          )}
        </div>
      </Card>

      <Modal open={showEditSurvey} onClose={() => setShowEditSurvey(false)} title="Edit Survey">
        <SurveyForm
          initialData={survey}
          onSubmit={handleUpdateSurvey}
          loading={saving}
          onCancel={() => setShowEditSurvey(false)}
        />
      </Modal>

      <Modal
        open={showAddQuestion}
        onClose={() => setShowAddQuestion(false)}
        title="Add Question"
        size="lg"
      >
        <QuestionBuilder
          onSubmit={handleAddQuestion}
          loading={saving}
          onCancel={() => setShowAddQuestion(false)}
        />
      </Modal>

      <Modal
        open={!!editingQuestion}
        onClose={() => setEditingQuestion(null)}
        title="Edit Question"
        size="lg"
      >
        {editingQuestion && (
          <QuestionBuilder
            initialData={editingQuestion}
            onSubmit={handleUpdateQuestion}
            loading={saving}
            onCancel={() => setEditingQuestion(null)}
          />
        )}
      </Modal>
    </>
  );
}
