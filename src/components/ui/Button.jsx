import React from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-primary text-ink-inverse hover:bg-primary-hover active:bg-primary-active border border-transparent',
  secondary:
    'bg-surface-canvas text-ink border border-border hover:bg-primary hover:text-ink-inverse hover:border-primary dark:bg-surface-card-dark dark:text-ink-dark dark:border-border-dark dark:hover:bg-primary dark:hover:text-ink-inverse dark:hover:border-primary',
  ghost:
    'bg-transparent text-ink hover:bg-muted dark:text-ink-dark dark:hover:bg-muted-dark border border-transparent',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2.5 text-xs tracking-wider',
  md: 'px-7 py-4 text-[15px] leading-6 tracking-wide',
  lg: 'px-8 py-4 text-[15px] leading-6 tracking-wider',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon = null,
  iconPosition = 'right',
  showDivider = false,
  href,
  type = 'button',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-3 rounded-none font-bold uppercase transition-colors duration-200 ease-governlia focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-canvas dark:focus-visible:ring-offset-surface-canvas-dark active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none select-none';

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const classes = `${baseClasses} ${variantClass} ${sizeClass} ${className}`;

  const renderIcon = () => {
    if (!Icon) return null;
    const dividerClass = showDivider
      ? variant === 'primary'
        ? 'pl-3 border-l border-white/30'
        : 'pl-3 border-l border-current/20'
      : '';
    return (
      <span className={`inline-flex items-center shrink-0 ${dividerClass}`}>
        <Icon className="w-4 h-4" aria-hidden="true" />
      </span>
    );
  };

  if (href && !disabled) {
    return (
      <a href={href} className={classes} {...props}>
        {iconPosition === 'left' && renderIcon()}
        <span>{children}</span>
        {iconPosition === 'right' && renderIcon()}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {iconPosition === 'left' && renderIcon()}
      <span>{children}</span>
      {iconPosition === 'right' && renderIcon()}
    </button>
  );
}
