import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, FileText } from 'lucide-react';
import { Spinner, Card, EmptyState, Badge } from '@/components/ui';
import Header from '@/components/layout/Header';
import { surveysApi } from '@/api';
import { useToast } from '@/hooks/useToast';
import SurveyStatusBadge from '@/features/surveys/components/SurveyStatusBadge';

export default function AnalyticsListPage() {
  const toast = useToast();
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return <Spinner size="lg" className="mt-32" />;
  }

  return (
    <>
      <Header
        title="Analytics"
        description="View response analytics for your surveys"
      />

      {surveys.length === 0 ? (
        <EmptyState
          icon={BarChart3}
          title="No surveys yet"
          description="Create a survey first to start viewing analytics."
        />
      ) : (
        <div className="grid gap-4">
          {surveys.map((survey) => (
            <Link key={survey.id} to={`/analytics/${survey.id}`}>
              <Card className="hover:border-primary-200 transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary-50 p-2">
                      <FileText className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">{survey.title}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                        <span>{survey.question_count ?? 0} questions</span>
                        <span>{survey.response_count ?? 0} responses</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <SurveyStatusBadge status={survey.status} />
                    <BarChart3 className="h-5 w-5 text-slate-400" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
