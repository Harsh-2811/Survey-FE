import { Link } from 'react-router-dom';
import { FileText, ExternalLink, BarChart3 } from 'lucide-react';
import { Card } from '@/components/ui';
import { timeAgo } from '@/utils/formatters';
import SurveyStatusBadge from './SurveyStatusBadge';

export default function SurveyCard({ survey }) {
  const questionCount = survey.question_count ?? survey.questions?.length ?? 0;
  const responseCount = survey.response_count ?? 0;

  return (
    <Card className="hover:border-primary-200 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 min-w-0">
          <div className="mt-0.5 rounded-lg bg-primary-50 p-2">
            <FileText className="h-5 w-5 text-primary-600" />
          </div>
          <div className="min-w-0">
            <Link
              to={`/surveys/${survey.id}`}
              className="text-base font-semibold text-slate-900 hover:text-primary-600 transition-colors"
            >
              {survey.title}
            </Link>
            {survey.description && (
              <p className="text-sm text-slate-500 mt-0.5 line-clamp-2">{survey.description}</p>
            )}
          </div>
        </div>
        <SurveyStatusBadge status={survey.status} />
      </div>

      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-100 text-sm text-slate-500">
        <span>{questionCount} question{questionCount !== 1 ? 's' : ''}</span>
        <span>{responseCount} response{responseCount !== 1 ? 's' : ''}</span>
        <span className="ml-auto">{timeAgo(survey.updated_at || survey.created_at)}</span>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <Link
          to={`/surveys/${survey.id}`}
          className="text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          Edit
        </Link>
        {survey.status === 'active' && survey.share_id && (
          <>
            <span className="text-slate-300">|</span>
            <Link
              to={`/s/${survey.share_id}`}
              target="_blank"
              className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-800"
            >
              Public Link
              <ExternalLink className="h-3 w-3" />
            </Link>
          </>
        )}
        <span className="text-slate-300">|</span>
        <Link
          to={`/analytics/${survey.id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-800"
        >
          <BarChart3 className="h-3 w-3" />
          Analytics
        </Link>
      </div>
    </Card>
  );
}
