import { clsx } from 'clsx';

export default function Card({ children, className, padding = true, ...props }) {
  return (
    <div
      className={clsx(
        'bg-white rounded-xl border border-slate-200 shadow-sm',
        padding && 'p-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ children, className }) {
  return (
    <div className={clsx('flex items-center justify-between pb-4 border-b border-slate-100', className)}>
      {children}
    </div>
  );
};

Card.Title = function CardTitle({ children, className }) {
  return <h3 className={clsx('text-lg font-semibold text-slate-900', className)}>{children}</h3>;
};
