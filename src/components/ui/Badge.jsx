import { classNames } from '@/lib/utils';

const TONES = {
  default: 'bg-gray-100 text-gray-700',
  primary: 'bg-primary-50 text-primary-600',
  success: 'bg-green-50 text-green-700',
  warning: 'bg-amber-50 text-amber-700',
  danger: 'bg-red-50 text-red-700',
  info: 'bg-blue-50 text-blue-700',
};

export default function Badge({ children, tone = 'default', dot = false, className }) {
  return (
    <span
      className={classNames(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        TONES[tone],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (['active', 'approved', 'signed', 'successful', 'done', 'open', 'completed', 'resolved'].includes(s)) return 'success';
  if (['pending', 'waiting', 'submitted', 'current', 'in review'].includes(s)) return 'warning';
  if (['rejected', 'overdue', 'failed', 'cancelled'].includes(s)) return 'danger';
  if (['not submitted', 'draft'].includes(s)) return 'default';
  return 'info';
}
