import React from 'react';
import { Layers, AlertTriangle, RotateCcw } from 'lucide-react';
import { StatusIndicator } from '../ui/StatusIndicator';
import { Badge } from '../ui/Badge';
import { MOCK_ENVIRONMENT } from '../../mock/mockData';
import { useIncident } from '../../context/IncidentContext';

export const Header: React.FC = () => {
  const {
    isIncidentActive,
    workflowStage,
    reproductionState,
    verificationOutcome,
    isFixApproved,
    resetDemo
  } = useIncident();

  const getSystemStatusLabel = () => {
    if (reproductionState === 'REPRODUCING') return 'REPRODUCING FAULT...';
    if (verificationOutcome === 'FIX_VERIFIED') return 'FIX VERIFIED (HEALTHY)';
    if (isFixApproved) return 'FIX APPROVED (STAGED)';
    if (isIncidentActive) return 'INCIDENT DETECTED';
    return 'SYSTEM OPERATIONAL';
  };

  const getSystemStatusType = () => {
    if (isIncidentActive) return 'CRITICAL';
    return 'HEALTHY';
  };

  return (
    <header
      style={{
        height: 'var(--header-height)',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid var(--border-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        boxShadow: '0 1px 2px rgba(60, 64, 67, 0.04)'
      }}
    >
      {/* Left side: Context breadcrumbs & Cluster */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              padding: '6px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: isIncidentActive ? 'var(--google-red-surface)' : 'var(--google-blue-surface)',
              color: isIncidentActive ? 'var(--google-red)' : 'var(--google-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {isIncidentActive ? <AlertTriangle size={18} /> : <Layers size={18} />}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                ResilientX Platform Control
              </span>
              <span style={{ color: 'var(--border-subtle)', fontSize: '12px' }}>/</span>
              <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                {MOCK_ENVIRONMENT.cluster}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side: Workflow Stage Pill, Quick Reset, Environment Pill, System Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Active Stage Indicator */}
        <Badge
          variant={
            workflowStage === 'OBSERVE'
              ? 'blue'
              : workflowStage === 'REPRODUCE'
              ? 'yellow'
              : workflowStage === 'DIAGNOSE'
              ? 'red'
              : workflowStage === 'FIX'
              ? 'purple'
              : 'green'
          }
          size="sm"
        >
          STAGE: {workflowStage}
        </Badge>

        {/* Quick Demo Reset Switch */}
        <button
          onClick={() => resetDemo()}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border-subtle)',
            backgroundColor: '#FFFFFF',
            color: 'var(--text-secondary)',
            fontSize: '11px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
          title="Reset the entire ResilientX demo workflow back to healthy baseline"
        >
          <RotateCcw size={12} />
          <span>Reset Demo</span>
        </button>

        {/* Environment Badge: SANDBOX */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: 'var(--google-blue-surface)',
            border: '1px solid var(--google-blue-border)',
            borderRadius: 'var(--radius-full)',
            padding: '4px 12px'
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--google-blue)'
            }}
          />
          <span
            className="font-mono"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              color: '#1a73e8',
              letterSpacing: '0.06em'
            }}
          >
            ENV: {MOCK_ENVIRONMENT.name}
          </span>
        </div>

        {/* System Status Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '4px 12px',
            backgroundColor:
              verificationOutcome === 'FIX_VERIFIED'
                ? 'var(--google-green-surface)'
                : isIncidentActive
                ? 'var(--google-red-surface)'
                : 'var(--google-green-surface)',
            border:
              verificationOutcome === 'FIX_VERIFIED'
                ? '1px solid var(--google-green-border)'
                : isIncidentActive
                ? '1px solid var(--google-red-border)'
                : '1px solid var(--google-green-border)',
            borderRadius: 'var(--radius-full)'
          }}
        >
          <StatusIndicator
            status={getSystemStatusType()}
            size="sm"
            label={getSystemStatusLabel()}
            showPulse={true}
          />
        </div>

        {/* Engine Version */}
        <Badge variant="purple" size="sm">
          {MOCK_ENVIRONMENT.resilienceEngineVersion}
        </Badge>
      </div>
    </header>
  );
};
