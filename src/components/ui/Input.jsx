import { forwardRef } from 'react';
import { classNames } from '@/lib/utils';

const Input = forwardRef(function Input(
  { label, error, hint, icon, className, inputClassName, id, ...rest },
  ref,
) {
  const inputId = id || rest.name;
  return (
    <div className={classNames('w-full', className)}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-ink mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sub">{icon}</span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={classNames(
            'w-full h-10 rounded-lg border bg-white px-3.5 text-sm text-ink placeholder:text-gray-400 transition-colors',
            'focus:border-primary-500 focus:ring-2 focus:ring-primary-100',
            icon && 'pl-10',
            error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-line',
            inputClassName,
          )}
          {...rest}
        />
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-xs text-sub">{hint}</p>}
    </div>
  );
});

export default Input;
