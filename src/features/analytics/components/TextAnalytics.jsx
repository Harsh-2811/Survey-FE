import { Card } from '@/components/ui';
import { MessageSquare } from 'lucide-react';

export default function TextAnalytics({ data }) {
  const recentResponses = data.recent_responses || [];
  const totalResponses = data.total_responses || 0;

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="h-5 w-5 text-slate-400" />
        <span className="text-sm text-slate-500">{totalResponses} text response{totalResponses !== 1 ? 's' : ''}</span>
      </div>
      {recentResponses.length === 0 ? (
        <p className="text-sm text-slate-400 italic">No responses yet</p>
      ) : (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {recentResponses.map((resp, i) => (
            <div key={i} className="p-3 rounded-lg bg-slate-50 text-sm text-slate-700">
              &ldquo;{resp}&rdquo;
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
