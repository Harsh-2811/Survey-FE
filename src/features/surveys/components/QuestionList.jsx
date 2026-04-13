import { GripVertical, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui';
import { QUESTION_TYPE_LABELS } from '@/utils/constants';

export default function QuestionList({ questions, onEdit, onDelete, readonly = false }) {
  if (!questions?.length) return null;

  return (
    <div className="space-y-3">
      {questions.map((q, index) => (
        <div
          key={q.id}
          className="flex items-start gap-3 p-4 rounded-lg border border-slate-200 bg-white hover:border-slate-300 transition-colors"
        >
          <div className="flex items-center gap-2 mt-0.5 text-slate-400">
            <GripVertical className="h-4 w-4" />
            <span className="text-sm font-medium min-w-[24px]">{index + 1}.</span>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900">{q.text}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <Badge color="blue">{QUESTION_TYPE_LABELS[q.question_type] || q.question_type}</Badge>
              {q.is_required && <Badge color="yellow">Required</Badge>}
            </div>
            {q.choices?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {q.choices.map((choice) => (
                  <span
                    key={choice.id}
                    className="inline-block px-2 py-0.5 text-xs bg-slate-100 text-slate-600 rounded"
                  >
                    {choice.text}
                  </span>
                ))}
              </div>
            )}
          </div>

          {!readonly && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => onEdit(q)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Delete this question?')) onDelete(q.id);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-danger-500 hover:bg-danger-50 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
