import { clsx } from 'clsx';

const colorMap = {
  gray: 'bg-slate-100 text-slate-700',
  blue: 'bg-primary-50 text-primary-700',
  green: 'bg-success-50 text-green-700',
  yellow: 'bg-warning-50 text-amber-700',
  red: 'bg-danger-50 text-red-700',
};

export default function Badge({ children, color = 'gray', className }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        colorMap[color],
        className,
      )}
    >
      {children}
    </span>
  );
}
