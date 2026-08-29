import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  RotateCcw,
  CheckCircle2,
  Clock,
  Circle,
  Activity,
  ArrowRight,
  ShieldCheck,
  Layers
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useIncident } from '../context/IncidentContext';
import { WorkflowStage } from '../types';

export const History: React.FC = () => {
  const navigate = useNavigate();
  const {
    timelineMilestones,
    historyEvents,
    resetDemo,
    verificationOutcome
  } = useIncident();

  const [selectedStage, setSelectedStage] = useState<string>('ALL');

  const filteredEvents = historyEvents.filter((e) => {
    if (selectedStage === 'ALL') return true;
    return e.stage === selectedStage;
  });

  const getStageBadgeVariant = (stage: WorkflowStage) => {
    switch (stage) {
      case 'OBSERVE': return 'blue';
      case 'REPRODUCE': return 'yellow';
      case 'DIAGNOSE': return 'red';
      case 'FIX': return 'purple';
      case 'VERIFY': return 'green';
    }
  };

  const completedMilestonesCount = timelineMilestones.filter((m) => m.status === 'COMPLETED').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Top Section Header */}
      <SectionHeader
        title="INCIDENT INVESTIGATION AUDIT & TIMELINE"
        description="Comprehensive chronological timeline and audit trail of the complete resilience lifecycle from anomaly detection to verification."
        badge={
          <Badge variant={completedMilestonesCount === 8 ? 'green' : 'blue'} size="md">
            {completedMilestonesCount === 8 ? 'WORKFLOW COMPLETE (8/8 MILESTONES)' : `${completedMilestonesCount}/8 MILESTONES COMPLETE`}
          </Badge>
        }
        action={
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button
              variant="secondary"
              size="sm"
              icon={<RotateCcw size={14} />}
              onClick={() => {
                resetDemo();
                navigate('/');
              }}
            >
              Reset Demo Session
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={<Activity size={14} />}
              onClick={() => navigate('/')}
            >
              Live Dashboard
            </Button>
          </div>
        }
      />

      {/* 1. PRIMARY DEDICATED INCIDENT INVESTIGATION TIMELINE */}
      <Card padding="lg">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={18} color="var(--brand-purple)" />
              <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)' }}>
                Incident Investigation Timeline
              </h3>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Sequential developer lifecycle from initial detection to verified mitigation
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Progress:</span>
            <div style={{ width: '120px', height: '8px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--border-light)', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${(completedMilestonesCount / 8) * 100}%`,
                  height: '100%',
                  backgroundColor: completedMilestonesCount === 8 ? 'var(--google-green)' : 'var(--google-blue)',
                  transition: 'width 0.3s ease'
                }}
              />
            </div>
            <span className="font-mono" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>
              {Math.round((completedMilestonesCount / 8) * 100)}%
            </span>
          </div>
        </div>

        {/* Vertical Stepper Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
          {timelineMilestones.map((milestone, idx) => {
            const isCompleted = milestone.status === 'COMPLETED';
            const isInProgress = milestone.status === 'IN_PROGRESS';
            const isLast = idx === timelineMilestones.length - 1;

            return (
              <div
                key={milestone.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  position: 'relative',
                  paddingBottom: isLast ? '0' : '24px'
                }}
              >
                {/* Connecting Line */}
                {!isLast && (
                  <div
                    style={{
                      position: 'absolute',
                      left: '15px',
                      top: '32px',
                      bottom: '0',
                      width: '2px',
                      backgroundColor: isCompleted ? 'var(--google-green)' : 'var(--border-light)',
                      zIndex: 1
                    }}
                  />
                )}

                {/* Milestone Node Icon */}
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: isCompleted
                      ? 'var(--google-green)'
                      : isInProgress
                      ? 'var(--google-yellow)'
                      : '#FFFFFF',
                    border: isCompleted
                      ? '2px solid var(--google-green)'
                      : isInProgress
                      ? '2px solid var(--google-yellow-dark)'
                      : '2px solid var(--border-light)',
                    color: isCompleted || isInProgress ? '#FFFFFF' : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: 800,
                    zIndex: 2,
                    flexShrink: 0,
                    boxShadow: isCompleted ? '0 2px 6px rgba(52, 168, 83, 0.25)' : 'none'
                  }}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={18} />
                  ) : isInProgress ? (
                    <Clock size={16} />
                  ) : (
                    <Circle size={10} />
                  )}
                </div>

                {/* Milestone Content Box */}
                <div
                  style={{
                    flex: 1,
                    padding: '12px 18px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: isCompleted
                      ? '#FFFFFF'
                      : isInProgress
                      ? 'var(--google-yellow-surface)'
                      : 'var(--bg-app)',
                    border: isCompleted
                      ? '1px solid var(--border-light)'
                      : isInProgress
                      ? '1.5px solid var(--google-yellow)'
                      : '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          color: isCompleted ? 'var(--google-blue)' : 'var(--text-muted)'
                        }}
                      >
                        STEP 0{milestone.stepNumber}
                      </span>
                      <h4
                        style={{
                          fontSize: '14px',
                          fontWeight: 800,
                          color: isCompleted
                            ? 'var(--text-primary)'
                            : isInProgress
                            ? '#b06000'
                            : 'var(--text-secondary)'
                        }}
                      >
                        {milestone.title}
                      </h4>
                      <Badge variant={getStageBadgeVariant(milestone.stage)} size="sm">
                        {milestone.stage}
                      </Badge>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {milestone.timestamp}
                      </span>
                      <Badge
                        variant={isCompleted ? 'green' : isInProgress ? 'yellow' : 'neutral'}
                        size="sm"
                      >
                        {milestone.status}
                      </Badge>
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: '12px',
                      color: isCompleted ? 'var(--text-secondary)' : 'var(--text-muted)',
                      lineHeight: 1.4
                    }}
                  >
                    {milestone.details}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    <span>Actor: <strong style={{ color: 'var(--text-primary)' }}>{milestone.actor}</strong></span>
                    <span>•</span>
                    <span>Service: <strong className="font-mono" style={{ color: 'var(--text-primary)' }}>{milestone.service}</strong></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* 2. CHRONOLOGICAL AUDIT STREAM */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)' }}>
            Chronological Audit Events
          </h3>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            {filteredEvents.length} Captured Events
          </span>
        </div>

        {/* Filter Controls */}
        <Card padding="sm">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginRight: '6px' }}>
              Filter by Pipeline Stage:
            </span>
            {['ALL', 'OBSERVE', 'REPRODUCE', 'DIAGNOSE', 'FIX', 'VERIFY'].map((stage) => {
              const isSelected = selectedStage === stage;
              return (
                <button
                  key={stage}
                  onClick={() => setSelectedStage(stage)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: isSelected ? '1px solid var(--google-blue)' : '1px solid var(--border-light)',
                    backgroundColor: isSelected ? 'var(--google-blue-surface)' : '#FFFFFF',
                    color: isSelected ? 'var(--google-blue-hover)' : 'var(--text-secondary)'
                  }}
                >
                  {stage}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Audit Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredEvents.map((evt) => (
            <Card key={evt.id} padding="md">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor:
                      evt.outcome === 'SUCCESS'
                        ? 'var(--google-green)'
                        : evt.outcome === 'FAILURE'
                        ? 'var(--google-red)'
                        : evt.outcome === 'WARNING'
                        ? 'var(--google-yellow)'
                        : 'var(--google-blue)',
                    marginTop: '6px',
                    flexShrink: 0
                  }}
                />

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <Badge variant={getStageBadgeVariant(evt.stage)} size="sm">
                        {evt.stage}
                      </Badge>
                      <span className="font-mono" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--google-blue)' }}>
                        {evt.id}
                      </span>
                      <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {evt.title}
                      </h4>
                    </div>

                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      {evt.timestamp}
                    </span>
                  </div>

                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {evt.details}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    <span>Actor: <strong style={{ color: 'var(--text-primary)' }}>{evt.actor}</strong></span>
                    <span>•</span>
                    <span>Target: <strong className="font-mono" style={{ color: 'var(--text-primary)' }}>{evt.service}</strong></span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Bottom Completion Banner */}
      {completedMilestonesCount === 8 && verificationOutcome === 'FIX_VERIFIED' && (
        <div
          style={{
            padding: '20px 24px',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'var(--google-green-surface)',
            border: '2px solid var(--google-green-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: 'var(--google-green)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ShieldCheck size={26} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#137333' }}>
                Resilience Engineering Investigation Complete — Fix Verified
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Full lifecycle completed: <strong>OBSERVE → REPRODUCE → DIAGNOSE → FIX → VERIFY</strong>. The system successfully withstands the failure in Sandbox.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <Button
              variant="secondary"
              size="md"
              icon={<RotateCcw size={14} />}
              onClick={() => {
                resetDemo();
                navigate('/');
              }}
            >
              Start New Investigation
            </Button>
            <Button
              variant="success"
              size="md"
              icon={<ArrowRight size={14} />}
              iconPosition="right"
              onClick={() => navigate('/')}
            >
              Return to Dashboard
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
