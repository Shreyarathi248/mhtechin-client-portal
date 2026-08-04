import { classNames } from '@/lib/utils';

export default function ProgressBar({ value = 0, className, barClassName, showLabel = false, size = 'md' }) {
  const v = Math.min(100, Math.max(0, value));
  const heights = { sm: 'h-1.5', md: 'h-2', lg: 'h-2.5' };
  return (
    <div className={classNames('w-full', className)}>
      <div className={classNames('w-full bg-gray-100 rounded-full overflow-hidden', heights[size])}>
        <div
          className={classNames('h-full bg-primary-500 rounded-full transition-all duration-500', barClassName)}
          style={{ width: `${v}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-xs text-sub text-right tabular-nums">{v}%</div>
      )}
    </div>
  );
}
