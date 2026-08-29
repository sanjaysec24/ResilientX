import React from 'react';
import { ServiceStatus } from '../../types';

interface StatusIndicatorProps {
  status: ServiceStatus | 'ONLINE' | 'OFFLINE' | 'RUNNING' | 'COMPLETED' | 'IDLE';
  label?: string;
  showPulse?: boolean;
  size?: 'sm' | 'md';
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  label,
  showPulse = true,
  size = 'md'
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'HEALTHY':
      case 'ONLINE':
      case 'COMPLETED':
        return {
          dot: 'var(--google-green)',
          glow: 'rgba(52, 168, 83, 0.3)',
          text: '#137333',
          defaultLabel: 'Healthy'
        };
      case 'DEGRADED':
      case 'RUNNING':
        return {
          dot: 'var(--google-yellow)',
          glow: 'rgba(251, 188, 4, 0.4)',
          text: '#b06000',
          defaultLabel: 'Degraded'
        };
      case 'CRITICAL':
      case 'OFFLINE':
        return {
          dot: 'var(--google-red)',
          glow: 'rgba(234, 67, 53, 0.35)',
          text: '#c5221f',
          defaultLabel: 'Critical'
        };
      case 'OBSERVING':
      case 'IDLE':
      default:
        return {
          dot: 'var(--google-blue)',
          glow: 'rgba(66, 133, 244, 0.35)',
          text: '#1a73e8',
          defaultLabel: 'Observing'
        };
    }
  };

  const config = getStatusColor();
  const displayLabel = label || config.defaultLabel;
  const dotSize = size === 'sm' ? 8 : 10;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {showPulse && (status === 'RUNNING' || status === 'CRITICAL' || status === 'DEGRADED') && (
          <span
            style={{
              position: 'absolute',
              width: `${dotSize * 2}px`,
              height: `${dotSize * 2}px`,
              borderRadius: '50%',
              backgroundColor: config.glow,
              animation: 'pulse-subtle 1.8s ease-in-out infinite'
            }}
          />
        )}
        <span
          style={{
            position: 'relative',
            width: `${dotSize}px`,
            height: `${dotSize}px`,
            borderRadius: '50%',
            backgroundColor: config.dot
          }}
        />
      </div>
      {displayLabel && (
        <span
          style={{
            fontSize: size === 'sm' ? '12px' : '13px',
            fontWeight: 500,
            color: config.text
          }}
        >
          {displayLabel}
        </span>
      )}
    </div>
  );
};
