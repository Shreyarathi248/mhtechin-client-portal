import { classNames } from '@/lib/utils';

function Card({ children, className, as: Tag = 'div' }) {
  return (
    <Tag className={classNames('bg-white border border-line rounded-xl shadow-soft', className)}>
      {children}
    </Tag>
  );
}

export default Card;
export { Card };

export function CardHeader({ title, subtitle, action, className }) {
  return (
    <div className={classNames('flex items-start justify-between gap-4 p-5 border-b border-line', className)}>
      <div className="min-w-0">
        <h3 className="text-[15px] font-semibold text-ink truncate">{title}</h3>
        {subtitle && <p className="text-sm text-sub mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function CardBody({ children, className }) {
  return <div className={classNames('p-5', className)}>{children}</div>;
}
