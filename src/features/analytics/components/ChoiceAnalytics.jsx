import { Card } from '@/components/ui';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

export default function ChoiceAnalytics({ data }) {
  const distribution = data.distribution || [];
  const totalAnswers = data.total_answers || 0;

  const chartData = Array.isArray(distribution)
    ? distribution.map((item) => ({
        name: item.text,
        count: item.count,
        percentage: item.percentage ?? (totalAnswers > 0 ? ((item.count / totalAnswers) * 100).toFixed(1) : 0),
      }))
    : Object.entries(distribution).map(([name, count]) => ({
        name,
        count,
        percentage: totalAnswers > 0 ? ((count / totalAnswers) * 100).toFixed(1) : 0,
      }));

  if (chartData.length === 0) {
    return (
      <Card>
        <p className="text-sm text-slate-400 italic">No responses yet</p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="mb-4 text-sm text-slate-500">
        {totalAnswers} response{totalAnswers !== 1 ? 's' : ''}
      </div>
      <ResponsiveContainer width="100%" height={Math.max(chartData.length * 50, 200)}>
        <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis
            type="category"
            dataKey="name"
            width={120}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            formatter={(value, _name, props) => [
              `${value} (${props.payload.percentage}%)`,
              'Responses',
            ]}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            }}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {chartData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 space-y-1.5">
        {chartData.map((item, i) => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <span className="text-slate-700">{item.name}</span>
            </div>
            <span className="text-slate-500 font-medium">{item.percentage}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
