import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Flame,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Zap,
  Database,
  ArrowUpRight,
  RefreshCw,
  Cpu,
  AlertCircle,
  AlertTriangle
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SectionHeader } from '../components/ui/SectionHeader';
import { MetricCard } from '../components/ui/MetricCard';
import { WorkflowStepper } from '../components/ui/WorkflowStepper';
import { ServiceTopology } from '../components/observability/ServiceTopology';
import { EngineeringEvidence } from '../components/observability/EngineeringEvidence';
import { useIncident } from '../context/IncidentContext';
import { MOCK_ENVIRONMENT } from '../mock/mockData';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const {
    workflowStage,
    isIncidentActive,
    activeIncident,
    systemHealth,
    metrics,
    topologyNodes,
    recentActivities,
    verificationOutcome,
    isFixApproved
  } = useIncident();

  const metricIcons = [
    <Zap size={18} color={isIncidentActive ? 'var(--google-red)' : 'var(--google-blue)'} />,
    <AlertCircle size={18} color={isIncidentActive ? 'var(--google-red)' : 'var(--google-green)'} />,
    <Database size={18} color={isIncidentActive ? 'var(--google-red)' : '#b06000'} />,
    <Activity size={18} color={isIncidentActive ? 'var(--google-red)' : 'var(--brand-purple)'} />
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Top Section Header */}
      <SectionHeader
        title="Infrastructure Observability & Telemetry"
        description="Live telemetry stream for the primary request lifecycle. Continuous health evaluation, distributed traces, and topology metrics."
        badge={
          <Badge
            variant={
              verificationOutcome === 'FIX_VERIFIED'
                ? 'green'
                : isIncidentActive
                ? 'red'
                : 'blue'
            }
            size="md"
          >
            {verificationOutcome === 'FIX_VERIFIED'
              ? 'STAGE 5: FIX VERIFIED'
              : isIncidentActive
              ? 'STAGE 1: INCIDENT DETECTED'
              : 'STAGE 1: OBSERVE'}
          </Badge>
        }
        action={
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button
              variant="secondary"
              size="sm"
              icon={<RefreshCw size={14} />}
              onClick={() => {}}
            >
              Live Stream
            </Button>
            <Button
              variant={isIncidentActive ? 'danger' : 'primary'}
              size="sm"
              icon={<Flame size={14} />}
              onClick={() => navigate('/failure-lab')}
            >
              {isIncidentActive ? 'Failure Lab Console' : 'Open Failure Lab'}
            </Button>
          </div>
        }
      />

      {/* Resilience Workflow Stepper */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}
          >
            Resilience Engineering Workflow
          </span>
          <span
            style={{
              fontSize: '12px',
              color:
                verificationOutcome === 'FIX_VERIFIED'
                  ? 'var(--google-green)'
                  : isIncidentActive
                  ? 'var(--google-red)'
                  : 'var(--google-blue)',
              fontWeight: 700
            }}
          >
            {verificationOutcome === 'FIX_VERIFIED'
              ? 'STATUS: FIX VERIFIED — SYSTEM ABSORBS FAILURE SAFELY'
              : isFixApproved
              ? 'STATUS: FIX APPROVED (STAGED FOR VERIFICATION)'
              : isIncidentActive
              ? 'STATUS: ACTIVE ANOMALY (DATABASE LATENCY)'
              : 'STATUS: HEALTHY BASELINE (OBSERVE)'}
          </span>
        </div>
        <WorkflowStepper
          currentStage={workflowStage}
          onSelectStage={(stage) => {
            if (stage === 'OBSERVE') navigate('/');
            else if (stage === 'REPRODUCE') navigate('/failure-lab');
            else if (stage === 'DIAGNOSE') navigate('/diagnosis');
            else if (stage === 'FIX') navigate('/diagnosis');
            else if (stage === 'VERIFY') navigate('/verification');
          }}
        />
      </div>

      {/* 1. System Health Card */}
      <Card
        padding="md"
        style={{
          border:
            verificationOutcome === 'FIX_VERIFIED'
              ? '1.5px solid var(--google-green-border)'
              : isIncidentActive
              ? '1px solid var(--google-red-border)'
              : '1px solid var(--google-green-border)',
          backgroundColor:
            verificationOutcome === 'FIX_VERIFIED'
              ? '#F6FCF8'
              : isIncidentActive
              ? '#FFF8F8'
              : '#F6FCF8'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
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
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isIncidentActive ? 'var(--google-red)' : 'var(--google-green)'
              }}
            >
              {isIncidentActive ? <AlertTriangle size={24} /> : <ShieldCheck size={24} />}
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 800,
                    color: isIncidentActive ? '#c5221f' : 'var(--text-primary)'
                  }}
                >
                  System Health: {verificationOutcome === 'FIX_VERIFIED' ? 'Verified Resilient (All Nodes Protected)' : systemHealth.statusLabel}
                </h3>
                <Badge variant={isIncidentActive ? 'red' : 'green'} size="sm">
                  {verificationOutcome === 'FIX_VERIFIED' ? '5/5 NODES VERIFIED' : `${systemHealth.healthyComponents}/${systemHealth.totalComponents} NODES HEALTHY`}
                </Badge>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                {verificationOutcome === 'FIX_VERIFIED'
                  ? 'All 5 core topology nodes protected under HikariCP pool optimization and Resilience4j circuit breakers.'
                  : systemHealth.message}{' '}
                (Cluster: <span className="font-mono">{MOCK_ENVIRONMENT.cluster}</span>)
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div>
              <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Topology Uptime
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  color: isIncidentActive ? 'var(--google-red)' : 'var(--google-green)'
                }}
              >
                {systemHealth.uptime}
              </span>
            </div>

            <div>
              <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Telemetry Sync
              </span>
              <span className="font-mono" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                {systemHealth.lastEvaluated}
              </span>
            </div>

            <StatusIndicator
              status={isIncidentActive ? 'CRITICAL' : 'HEALTHY'}
              size="md"
              label={verificationOutcome === 'FIX_VERIFIED' ? 'FIX VERIFIED' : systemHealth.status}
              showPulse={true}
            />
          </div>
        </div>
      </Card>

      {/* 2. 4 Core Metrics Cards */}
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((metric, idx) => (
          <MetricCard key={metric.title} metric={metric} icon={metricIcons[idx]} />
        ))}
      </div>

      {/* 3. Service Topology Visualization */}
      <div>
        <ServiceTopology nodes={topologyNodes} />
      </div>

      {/* 4. Engineering Evidence Section */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Cpu size={16} color="var(--google-blue)" />
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Engineering Evidence Console
            </h3>
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Correlated OTel Spans, Logs & Matrix Telemetry
          </span>
        </div>
        <EngineeringEvidence />
      </div>

      {/* Bottom Grid: 5. Active Incident Section & 6. Recent Activity */}
      <div className="grid grid-cols-12 gap-6">
        {/* 5. Active Incident Section (7 cols) */}
        <div className="col-span-7" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Card padding="none">
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={18} color={isIncidentActive ? 'var(--google-red)' : 'var(--google-green)'} />
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Active Incident Queue
                </h3>
              </div>
              <Badge variant={isIncidentActive ? 'red' : 'green'} size="sm">
                {isIncidentActive ? '1 Active Incident' : '0 Active Incidents'}
              </Badge>
            </div>

            {/* When Incident is active, show the live incident card */}
            {isIncidentActive && activeIncident ? (
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Badge variant="red" size="md">
                      SEVERITY: {activeIncident.severity}
                    </Badge>
                    <span className="font-mono" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {activeIncident.id}
                    </span>
                    <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#c5221f' }}>
                      {activeIncident.title}
                    </h4>
                  </div>
                  <Badge variant="purple" size="sm">
                    {activeIncident.status}
                  </Badge>
                </div>

                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {activeIncident.summary}
                </p>

                {/* Signals Badges */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Detected Signals:
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {activeIncident.signals?.map((sig, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--google-red-surface)',
                          color: '#c5221f',
                          border: '1px solid var(--google-red-border)'
                        }}
                      >
                        • {sig}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Affected Services */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                  <span>Affected:</span>
                  <span className="font-mono" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                    {activeIncident.affectedServices?.join(', ')}
                  </span>
                  <span>(Root: <strong className="font-mono">{activeIncident.service}</strong>)</span>
                </div>

                {/* Direct Action Buttons */}
                <div style={{ display: 'flex', gap: '8px', paddingTop: '6px', borderTop: '1px solid var(--border-light)' }}>
                  <Button
                    variant="purple"
                    size="sm"
                    icon={<Activity size={13} />}
                    onClick={() => navigate('/diagnosis')}
                  >
                    Investigate AI Diagnosis
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<ArrowUpRight size={13} />}
                    iconPosition="right"
                    onClick={() => navigate('/incidents')}
                  >
                    View Evidence in Incidents
                  </Button>
                </div>
              </div>
            ) : (
              <div
                style={{
                  padding: '36px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  backgroundColor: '#FFFFFF',
                  gap: '10px'
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--google-green-surface)',
                    border: '1px solid var(--google-green-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--google-green)'
                  }}
                >
                  <CheckCircle2 size={26} />
                </div>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>
                    No active incident
                  </h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px', maxWidth: '420px' }}>
                    All topology nodes are operating within established resilience tolerances.
                  </p>
                </div>

                <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={<Flame size={13} />}
                    onClick={() => navigate('/failure-lab')}
                  >
                    Simulate Failure in Lab
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<ArrowUpRight size={13} />}
                    iconPosition="right"
                    onClick={() => navigate('/history')}
                  >
                    View Investigation History
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* 6. Recent Activity Section (5 cols) */}
        <div className="col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Card padding="none">
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={18} color="var(--google-blue)" />
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Recent Engineering Activity
                </h3>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate('/history')}>
                View Audit
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {recentActivities.map((activity, idx) => (
                <div
                  key={activity.id}
                  style={{
                    padding: '14px 20px',
                    borderBottom: idx < recentActivities.length - 1 ? '1px solid var(--border-light)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {activity.title}
                    </span>
                    <Badge variant={activity.badgeColor} size="sm">
                      {activity.badge}
                    </Badge>
                  </div>

                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {activity.details}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    <span>Target: <strong className="font-mono" style={{ color: 'var(--text-primary)' }}>{activity.service}</strong></span>
                    <span>{activity.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
