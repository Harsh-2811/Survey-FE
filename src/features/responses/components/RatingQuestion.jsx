import { Star } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';

export default function RatingQuestion({ question, value, onChange }) {
  const [hover, setHover] = useState(0);
  const current = value || 0;
  const minRating = question.config?.min_rating ?? 1;
  const maxRating = question.config?.max_rating ?? 5;
  const count = maxRating - minRating + 1;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }, (_, i) => minRating + i).map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="p-1 transition-transform hover:scale-110"
        >
          <Star
            className={clsx(
              'h-8 w-8 transition-colors',
              (hover || current) >= star
                ? 'fill-amber-400 text-amber-400'
                : 'fill-none text-slate-300',
            )}
          />
        </button>
      ))}
      {current > 0 && (
        <span className="ml-2 text-sm text-slate-500">{current} / {maxRating}</span>
      )}
    </div>
  );
}
