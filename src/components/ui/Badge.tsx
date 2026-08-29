import React from 'react';

export type BadgeVariant = 
  | 'blue' 
  | 'green' 
  | 'red' 
  | 'yellow' 
  | 'purple' 
  | 'neutral' 
  | 'outline';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  icon,
  className = ''
}) => {
  const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
    blue: {
      backgroundColor: 'var(--google-blue-surface)',
      color: '#1a73e8',
      border: '1px solid var(--google-blue-border)'
    },
    green: {
      backgroundColor: 'var(--google-green-surface)',
      color: '#137333',
      border: '1px solid var(--google-green-border)'
    },
    red: {
      backgroundColor: 'var(--google-red-surface)',
      color: '#c5221f',
      border: '1px solid var(--google-red-border)'
    },
    yellow: {
      backgroundColor: 'var(--google-yellow-surface)',
      color: '#b06000',
      border: '1px solid var(--google-yellow-border)'
    },
    purple: {
      backgroundColor: 'var(--brand-purple-surface)',
      color: '#7e22ce',
      border: '1px solid var(--brand-purple-border)'
    },
    neutral: {
      backgroundColor: 'var(--bg-surface-secondary)',
      color: 'var(--text-secondary)',
      border: '1px solid var(--border-light)'
    },
    outline: {
      backgroundColor: 'transparent',
      color: 'var(--text-secondary)',
      border: '1px solid var(--border-subtle)'
    }
  };

  const sizeStyles = {
    sm: {
      padding: '2px 8px',
      fontSize: '11px',
      gap: '4px'
    },
    md: {
      padding: '4px 10px',
      fontSize: '12px',
      gap: '6px'
    }
  };

  return (
    <span
      className={`resilient-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontWeight: 600,
        borderRadius: 'var(--radius-full)',
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap',
        ...variantStyles[variant],
        ...sizeStyles[size]
      }}
    >
      {icon && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </span>
  );
};
