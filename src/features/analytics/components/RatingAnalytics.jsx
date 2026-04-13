import { Star } from 'lucide-react';
import { Card } from '@/components/ui';
import { clsx } from 'clsx';

export default function RatingAnalytics({ data }) {
  const distribution = data.distribution || {};
  const average = data.average || 0;
  const totalAnswers = data.total_answers || 0;

  const keys = Object.keys(distribution).map(Number).filter((n) => !isNaN(n));
  const minStar = keys.length > 0 ? Math.min(...keys) : 1;
  const maxStar = keys.length > 0 ? Math.max(...keys) : 5;
  const starCount = maxStar - minStar + 1;

  const ratings = Array.from({ length: starCount }, (_, i) => ({
    star: minStar + i,
    count: distribution[String(minStar + i)] || 0,
  })).reverse();

  const maxCount = Math.max(...ratings.map((r) => r.count), 1);

  return (
    <Card>
      <div className="flex items-center gap-6 mb-6">
        <div className="text-center">
          <div className="text-4xl font-bold text-slate-900">{average.toFixed(1)}</div>
          <div className="flex items-center gap-0.5 mt-1 justify-center">
            {Array.from({ length: starCount }, (_, i) => (
              <Star
                key={i}
                className={clsx(
                  'h-4 w-4',
                  (minStar + i) <= Math.round(average)
                    ? 'fill-amber-400 text-amber-400'
                    : 'fill-none text-slate-300',
                )}
              />
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-1">{totalAnswers} rating{totalAnswers !== 1 ? 's' : ''}</p>
        </div>

        <div className="flex-1 space-y-2">
          {ratings.map(({ star, count }) => {
            const percentage = totalAnswers > 0 ? (count / totalAnswers) * 100 : 0;
            return (
              <div key={star} className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-1 w-8 justify-end text-slate-600">
                  {star} <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                </div>
                <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all"
                    style={{ width: `${(count / maxCount) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-slate-500 w-10 text-right">
                  {percentage.toFixed(0)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
