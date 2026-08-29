import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'purple' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  children,
  fullWidth = false,
  className = '',
  disabled,
  style,
  ...props
}) => {
  const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--google-blue)',
      color: '#ffffff',
      border: '1px solid transparent',
      boxShadow: '0 1px 2px rgba(66, 133, 244, 0.2)'
    },
    secondary: {
      backgroundColor: '#ffffff',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-subtle)',
      boxShadow: 'var(--shadow-sm)'
    },
    danger: {
      backgroundColor: 'var(--google-red)',
      color: '#ffffff',
      border: '1px solid transparent',
      boxShadow: '0 1px 2px rgba(234, 67, 53, 0.2)'
    },
    purple: {
      backgroundColor: 'var(--brand-purple)',
      color: '#ffffff',
      border: '1px solid transparent',
      boxShadow: '0 1px 2px rgba(168, 85, 247, 0.2)'
    },
    success: {
      backgroundColor: 'var(--google-green)',
      color: '#ffffff',
      border: '1px solid transparent',
      boxShadow: '0 1px 2px rgba(52, 168, 83, 0.2)'
    },
    ghost: {
      backgroundColor: 'transparent',
      color: 'var(--text-secondary)',
      border: '1px solid transparent'
    }
  };

  const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
    sm: {
      padding: '6px 12px',
      fontSize: '12px',
      gap: '6px',
      height: '32px'
    },
    md: {
      padding: '8px 16px',
      fontSize: '13px',
      gap: '8px',
      height: '38px'
    },
    lg: {
      padding: '10px 20px',
      fontSize: '14px',
      gap: '10px',
      height: '44px'
    }
  };

  return (
    <button
      className={`resilient-button ${className}`}
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-sans)',
        fontWeight: 600,
        borderRadius: 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        transition: 'all 0.15s ease',
        outline: 'none',
        width: fullWidth ? '100%' : 'auto',
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...style
      }}
      {...props}
    >
      {icon && iconPosition === 'left' && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}
    </button>
  );
};
