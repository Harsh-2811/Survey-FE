import { Card } from '@/components/ui';
import { clsx } from 'clsx';

export default function AnalyticsSummaryCard({ icon: Icon, label, value, color = 'primary' }) {
  const colorMap = {
    primary: 'bg-primary-50 text-primary-600',
    success: 'bg-success-50 text-green-600',
    warning: 'bg-warning-50 text-amber-600',
    danger: 'bg-danger-50 text-red-600',
  };

  return (
    <Card className="flex items-center gap-4">
      <div className={clsx('rounded-lg p-3', colorMap[color])}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
      </div>
    </Card>
  );
}
