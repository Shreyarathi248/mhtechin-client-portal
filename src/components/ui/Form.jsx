import { classNames } from '@/lib/utils';

export function Select({ label, error, children, className, id, ...rest }) {
  const selectId = id || rest.name;
  return (
    <div className={classNames('w-full', className)}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-ink mb-1.5">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={classNames(
          'w-full h-10 rounded-lg border bg-white px-3.5 text-sm text-ink transition-colors appearance-none',
          'focus:border-primary-500 focus:ring-2 focus:ring-primary-100',
          'bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%236B7280%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpolyline points=%276 9 12 15 18 9%27/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_0.75rem_center] bg-no-repeat pr-9',
          error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-line',
        )}
        {...rest}
      >
        {children}
      </select>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function Textarea({ label, error, className, id, ...rest }) {
  const tid = id || rest.name;
  return (
    <div className={classNames('w-full', className)}>
      {label && (
        <label htmlFor={tid} className="block text-sm font-medium text-ink mb-1.5">
          {label}
        </label>
      )}
      <textarea
        id={tid}
        className={classNames(
          'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-gray-400 transition-colors resize-y min-h-[120px]',
          'focus:border-primary-500 focus:ring-2 focus:ring-primary-100',
          error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-line',
        )}
        {...rest}
      />
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function Checkbox({ label, checked, onChange, className, id, ...rest }) {
  return (
    <label
      htmlFor={id}
      className={classNames('inline-flex items-start gap-2.5 cursor-pointer select-none', className)}
    >
      <span className="relative flex items-center mt-0.5">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer h-4 w-4 rounded border-line text-primary-500 focus:ring-primary-300 cursor-pointer"
          {...rest}
        />
      </span>
      {label && <span className="text-sm text-ink leading-relaxed">{label}</span>}
    </label>
  );
}
