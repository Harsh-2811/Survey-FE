import { useState, useEffect, useCallback } from 'react';
import { Plus, FileText } from 'lucide-react';
import { Button, Modal, Spinner, EmptyState } from '@/components/ui';
import Header from '@/components/layout/Header';
import { surveysApi } from '@/api';
import { useToast } from '@/hooks/useToast';
import SurveyCard from '../components/SurveyCard';
import SurveyForm from '../components/SurveyForm';

export default function SurveyListPage() {
  const toast = useToast();
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const fetchSurveys = useCallback(async () => {
    try {
      const { data } = await surveysApi.list();
      setSurveys(Array.isArray(data) ? data : data.results || []);
    } catch {
      toast.error('Failed to load surveys');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchSurveys();
  }, [fetchSurveys]);

  async function handleCreate(formData) {
    setCreating(true);
    try {
      await surveysApi.create(formData);
      toast.success('Survey created successfully');
      setShowCreate(false);
      fetchSurveys();
    } catch {
      toast.error('Failed to create survey');
    } finally {
      setCreating(false);
    }
  }


  if (loading) {
    return <Spinner size="lg" className="mt-32" />;
  }

  return (
    <>
      <Header
        title="Surveys"
        description="Create and manage your organization's surveys"
        action={
          <Button onClick={() => setShowCreate(true)}>
            <Plus className="h-4 w-4" />
            New Survey
          </Button>
        }
      />

      {surveys.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No surveys yet"
          description="Create your first survey to start collecting responses from your audience."
          action={
            <Button onClick={() => setShowCreate(true)}>
              <Plus className="h-4 w-4" />
              Create Survey
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4">
          {surveys.map((survey) => (
            <SurveyCard key={survey.id} survey={survey} />
          ))}
        </div>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Create Survey">
        <SurveyForm onSubmit={handleCreate} loading={creating} onCancel={() => setShowCreate(false)} />
      </Modal>
    </>
  );
}
