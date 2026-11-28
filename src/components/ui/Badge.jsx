import React from 'react';

const VARIANT_CLASSES = {
  primary: 'bg-primary text-ink-inverse rounded-none',
  subtle: 'bg-muted text-ink-muted dark:bg-muted-dark dark:text-ink-muted-dark rounded-none',
  pill: 'bg-muted text-ink-muted dark:bg-muted-dark dark:text-ink-muted-dark rounded-pill',
  outline:
    'bg-transparent border border-border text-ink-muted dark:border-border-dark dark:text-ink-muted-dark rounded-none',
};

export default function Badge({ variant = 'subtle', className = '', children, ...props }) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.subtle;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold uppercase tracking-wider ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
