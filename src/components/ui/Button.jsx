import { classNames } from '@/lib/utils';

const VARIANTS = {
  primary:
    'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 disabled:bg-primary-300',
  secondary:
    'bg-white text-ink border border-line hover:bg-surface active:bg-line disabled:opacity-50',
  ghost: 'bg-transparent text-ink hover:bg-surface active:bg-line disabled:opacity-50',
  danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 disabled:bg-red-300',
  subtle: 'bg-primary-50 text-primary-600 hover:bg-primary-100 active:bg-primary-200',
};

const SIZES = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  leftIcon,
  rightIcon,
  ...rest
}) {
  return (
    <button
      type={type}
      className={classNames(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-150 select-none disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-1',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
