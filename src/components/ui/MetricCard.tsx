import React from 'react';
import { Card } from './Card';
import { Badge } from './Badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ResilienceMetric } from '../../types';

interface MetricCardProps {
  metric: ResilienceMetric;
  icon?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({ metric, icon }) => {
  const renderTrend = () => {
    if (metric.trend === 'up') {
      return (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '12px',
            fontWeight: 600,
            color: metric.isPositive ? 'var(--google-green)' : 'var(--google-red)'
          }}
        >
          <TrendingUp size={14} />
          {metric.changeLabel}
        </span>
      );
    }
    if (metric.trend === 'down') {
      return (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '12px',
            fontWeight: 600,
            color: metric.isPositive ? 'var(--google-green)' : 'var(--google-red)'
          }}
        >
          <TrendingDown size={14} />
          {metric.changeLabel}
        </span>
      );
    }
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '12px',
          fontWeight: 500,
          color: 'var(--text-muted)'
        }}
      >
        <Minus size={14} />
        {metric.changeLabel}
      </span>
    );
  };

  return (
    <Card padding="md" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
        <span
          style={{
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em'
          }}
        >
          {metric.title}
        </span>
        {icon && (
          <div
            style={{
              padding: '8px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--google-blue-surface)',
              color: 'var(--google-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {icon}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
        <span
          className="font-mono"
          style={{
            fontSize: '28px',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em'
          }}
        >
          {metric.value}
        </span>
        {metric.badgeText && (
          <Badge variant="blue" size="sm">
            {metric.badgeText}
          </Badge>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
        {renderTrend()}
      </div>

      <div
        style={{
          fontSize: '11px',
          color: 'var(--text-muted)',
          marginTop: '8px',
          borderTop: '1px solid var(--border-light)',
          paddingTop: '8px'
        }}
      >
        {metric.description}
      </div>
    </Card>
  );
};
