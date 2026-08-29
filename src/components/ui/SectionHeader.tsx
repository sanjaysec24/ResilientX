import React from 'react';

interface SectionHeaderProps {
  title: string;
  description?: string;
  badge?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  badge,
  action,
  className = ''
}) => {
  return (
    <div
      className={`section-header ${className}`}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: '20px',
        gap: '16px',
        flexWrap: 'wrap'
      }}
    >
      <div style={{ flex: '1 1 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <h2
            style={{
              fontSize: '18px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.01em',
              margin: 0
            }}
          >
            {title}
          </h2>
          {badge}
        </div>
        {description && (
          <p
            style={{
              fontSize: '13px',
              color: 'var(--text-secondary)',
              marginTop: '4px',
              lineHeight: 1.4,
              margin: '4px 0 0 0'
            }}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>{action}</div>}
    </div>
  );
};
