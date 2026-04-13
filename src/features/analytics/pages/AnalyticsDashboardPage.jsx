import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Users, MessageSquare, HelpCircle } from 'lucide-react';
import { Spinner, Card, EmptyState } from '@/components/ui';
import Header from '@/components/layout/Header';
import { analyticsApi, surveysApi } from '@/api';
import { useToast } from '@/hooks/useToast';
import { QUESTION_TYPES, QUESTION_TYPE_LABELS } from '@/utils/constants';
import { formatNumber } from '@/utils/formatters';
import SurveyStatusBadge from '@/features/surveys/components/SurveyStatusBadge';
import AnalyticsSummaryCard from '../components/AnalyticsSummaryCard';
import TextAnalytics from '../components/TextAnalytics';
import ChoiceAnalytics from '../components/ChoiceAnalytics';
import RatingAnalytics from '../components/RatingAnalytics';

const questionAnalyticsMap = {
  [QUESTION_TYPES.TEXT]: TextAnalytics,
  [QUESTION_TYPES.SINGLE_CHOICE]: ChoiceAnalytics,
  [QUESTION_TYPES.MULTIPLE_CHOICE]: ChoiceAnalytics,
  [QUESTION_TYPES.RATING]: RatingAnalytics,
};

export default function AnalyticsDashboardPage() {
  const { surveyId } = useParams();
  const toast = useToast();

  const [survey, setSurvey] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [surveyRes, analyticsRes] = await Promise.all([
        surveysApi.get(surveyId),
        analyticsApi.getSurveyAnalytics(surveyId),
      ]);
      setSurvey(surveyRes.data);
      setAnalytics(analyticsRes.data);
    } catch {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  }, [surveyId, toast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return <Spinner size="lg" className="mt-32" />;
  }

  if (!survey || !analytics) {
    return (
      <EmptyState
        icon={HelpCircle}
        title="Analytics unavailable"
        description="Could not load analytics for this survey."
      />
    );
  }

  const totalResponses = analytics.total_responses || 0;
  const questionCount = analytics.questions?.length || 0;

  return (
    <>
      <div className="mb-6">
        <Link
          to={`/surveys/${surveyId}`}
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Survey
        </Link>
      </div>

      <Header
        title={
          <div className="flex items-center gap-3">
            <span>Analytics: {survey.title}</span>
            <SurveyStatusBadge status={survey.status} />
          </div>
        }
        description="Aggregated response data and insights"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <AnalyticsSummaryCard
          icon={Users}
          label="Total Responses"
          value={formatNumber(totalResponses)}
          color="primary"
        />
        <AnalyticsSummaryCard
          icon={HelpCircle}
          label="Questions"
          value={questionCount}
          color="success"
        />
        <AnalyticsSummaryCard
          icon={MessageSquare}
          label="Avg. Completion"
          value={analytics.avg_completion ? `${analytics.avg_completion}%` : '—'}
          color="warning"
        />
      </div>

      {questionCount === 0 ? (
        <Card>
          <EmptyState
            icon={HelpCircle}
            title="No questions"
            description="This survey has no questions yet."
          />
        </Card>
      ) : (
        <div className="space-y-6">
          {analytics.questions
            .filter((q) => q.question_type !== QUESTION_TYPES.TEXT)
            .map((q, index) => {
              const AnalyticsComponent = questionAnalyticsMap[q.question_type];
              return (
                <div key={q.id || index}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm font-medium text-slate-400">{index + 1}.</span>
                    <h3 className="text-base font-medium text-slate-900">{q.text}</h3>
                    <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      {QUESTION_TYPE_LABELS[q.question_type] || q.question_type}
                    </span>
                  </div>
                  {AnalyticsComponent ? (
                    <AnalyticsComponent data={q} />
                  ) : (
                    <Card>
                      <p className="text-sm text-slate-400">No visualization for this question type</p>
                    </Card>
                  )}
                </div>
              );
            })}
        </div>
      )}
    </>
  );
}
