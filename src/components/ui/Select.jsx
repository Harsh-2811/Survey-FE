import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Select = forwardRef(function Select({ label, error, required, options, placeholder, className, ...props }, ref) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-slate-700">
          {label}
          {required && <span className="text-danger-500 ml-0.5">*</span>}
        </label>
      )}
      <select
        ref={ref}
        className={clsx(
          'block w-full rounded-lg border px-3 py-2 text-sm shadow-sm transition-colors bg-white',
          'focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20',
          error ? 'border-danger-500' : 'border-slate-300',
          className,
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-sm text-danger-500">{error}</p>}
    </div>
  );
});

export default Select;
