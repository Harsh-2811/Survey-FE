import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Textarea = forwardRef(function Textarea({ label, error, required, className, ...props }, ref) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-slate-700">
          {label}
          {required && <span className="text-danger-500 ml-0.5">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        className={clsx(
          'block w-full rounded-lg border px-3 py-2 text-sm shadow-sm transition-colors resize-y min-h-[80px]',
          'placeholder:text-slate-400',
          'focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20',
          error ? 'border-danger-500' : 'border-slate-300',
          className,
        )}
        {...props}
      />
      {error && <p className="text-sm text-danger-500">{error}</p>}
    </div>
  );
});

export default Textarea;
