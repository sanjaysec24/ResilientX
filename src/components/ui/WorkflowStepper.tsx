import React from 'react';
import { Eye, Flame, Activity, Wrench, ShieldCheck } from 'lucide-react';
import { WorkflowStage } from '../../types';

interface WorkflowStepperProps {
  currentStage?: WorkflowStage;
  onSelectStage?: (stage: WorkflowStage) => void;
  compact?: boolean;
}

interface StepConfig {
  stage: WorkflowStage;
  label: string;
  description: string;
  color: string;
  accentBg: string;
  icon: React.ReactNode;
}

export const WorkflowStepper: React.FC<WorkflowStepperProps> = ({
  currentStage,
  onSelectStage,
  compact = false
}) => {
  const steps: StepConfig[] = [
    {
      stage: 'OBSERVE',
      label: 'Observe',
      description: 'Telemetry stream & anomaly detection',
      color: '#4285F4', // Google Blue
      accentBg: '#E8F0FE',
      icon: <Eye size={16} />
    },
    {
      stage: 'REPRODUCE',
      label: 'Reproduce',
      description: 'Deterministic chaos injection',
      color: '#FBBC04', // Google Yellow
      accentBg: '#FEF7E0',
      icon: <Flame size={16} />
    },
    {
      stage: 'DIAGNOSE',
      label: 'Diagnose',
      description: 'AI-assisted root cause analysis',
      color: '#EA4335', // Google Red
      accentBg: '#FCE8E6',
      icon: <Activity size={16} />
    },
    {
      stage: 'FIX',
      label: 'Fix',
      description: 'Automated patch & config remediation',
      color: '#A855F7', // Purple
      accentBg: '#F3E8FF',
      icon: <Wrench size={16} />
    },
    {
      stage: 'VERIFY',
      label: 'Verify',
      description: 'Regression barrier & load validation',
      color: '#34A853', // Google Green
      accentBg: '#E6F4EA',
      icon: <ShieldCheck size={16} />
    }
  ];

  if (compact) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 12px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--text-secondary)',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            marginRight: '4px'
          }}
        >
          Workflow:
        </span>
        {steps.map((step, idx) => {
          const isActive = currentStage === step.stage;
          return (
            <React.Fragment key={step.stage}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '11px',
                  fontWeight: isActive ? 700 : 500,
                  backgroundColor: isActive ? step.accentBg : 'transparent',
                  color: isActive ? step.color : 'var(--text-secondary)',
                  border: isActive ? `1px solid ${step.color}` : '1px solid transparent'
                }}
              >
                {step.label}
              </span>
              {idx < steps.length - 1 && <span style={{ color: 'var(--border-subtle)', fontSize: '10px' }}>→</span>}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '12px',
        width: '100%'
      }}
    >
      {steps.map((step, idx) => {
        const isActive = currentStage === step.stage;
        return (
          <div
            key={step.stage}
            onClick={() => onSelectStage && onSelectStage(step.stage)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '12px 14px',
              backgroundColor: isActive ? step.accentBg : '#FFFFFF',
              border: isActive ? `1.5px solid ${step.color}` : '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              cursor: onSelectStage ? 'pointer' : 'default',
              boxShadow: isActive ? '0 2px 6px rgba(0,0,0,0.06)' : 'var(--shadow-sm)',
              position: 'relative',
              transition: 'all 0.15s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '6px',
                  backgroundColor: isActive ? step.color : step.accentBg,
                  color: isActive ? '#FFFFFF' : step.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {step.icon}
              </div>
              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--text-muted)'
                }}
              >
                0{idx + 1}
              </span>
            </div>

            <span
              style={{
                fontSize: '13px',
                fontWeight: 700,
                color: isActive ? step.color : 'var(--text-primary)',
                letterSpacing: '0.01em'
              }}
            >
              {step.label.toUpperCase()}
            </span>
            <span
              style={{
                fontSize: '11px',
                color: 'var(--text-secondary)',
                lineHeight: 1.3,
                marginTop: '2px'
              }}
            >
              {step.description}
            </span>
          </div>
        );
      })}
    </div>
  );
};
