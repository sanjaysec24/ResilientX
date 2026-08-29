import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'flat' | 'outline' | 'interactive';
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className = '',
  padding = 'md',
  style,
  ...props
}) => {
  const paddingStyles = {
    none: '0px',
    sm: '12px 16px',
    md: '20px 24px',
    lg: '28px 32px'
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    default: {
      backgroundColor: 'var(--bg-surface)',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)'
    },
    flat: {
      backgroundColor: 'var(--bg-surface-secondary)',
      border: '1px solid transparent',
      borderRadius: 'var(--radius-lg)'
    },
    outline: {
      backgroundColor: 'var(--bg-surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)'
    },
    interactive: {
      backgroundColor: 'var(--bg-surface)',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      cursor: 'pointer',
      transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease'
    }
  };

  return (
    <div
      className={`resilient-card ${className}`}
      style={{
        ...variantStyles[variant],
        padding: paddingStyles[padding],
        ...style
      }}
      {...props}
    >
      {children}
    </div>
  );
};
