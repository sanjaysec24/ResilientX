import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Activity,
  ArrowRight,
  Database,
  Sparkles,
  Info
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useIncident } from '../context/IncidentContext';

export const Verification: React.FC = () => {
  const navigate = useNavigate();
  const {
    verificationStatus,
    verificationOutcome,
    reproductionMessage,
    replayVerification,
    resetVerification
  } = useIncident();

  const [forceFailScenario, setForceFailScenario] = useState<boolean>(false);

  const isVerifying = verificationStatus === 'VERIFYING';
  const isComplete = verificationStatus === 'VERIFICATION_COMPLETE';
  const outcome = forceFailScenario ? 'FIX_NOT_VERIFIED' : verificationOutcome;

  const handleReplay = () => {
    replayVerification('Database Latency');
  };

  const comparisonMetrics = [
    {
      metric: 'Request Latency',
      description: 'P99 end-to-end checkout transaction latency',
      before: {
        value: '1,850 ms',
        status: 'CRITICAL',
        detail: 'SLA Breached (120ms max SLA). Blocked on connection pool permit.'
      },
      after: {
        value: '42.5 ms',
        status: 'HEALTHY',
        detail: 'Within SLA limits. Connection acquired in 1.2ms with fail-fast budget.'
      }
    },
    {
      metric: 'Error Rate',
      description: 'HTTP 5xx & gRPC DEADLINE_EXCEEDED error ratio',
      before: {
        value: '4.80 %',
        status: 'CRITICAL',
        detail: 'Cascading HTTP 504 Gateway Timeouts on Ingress and Order services.'
      },
      after: {
        value: '0.00 %',
        status: 'HEALTHY',
        detail: 'Zero 5xx errors recorded across 5,000 synthetic sandbox requests.'
      }
    },
    {
      metric: 'Failure Rate',
      description: 'Connection pool contention & thread saturation',
      before: {
        value: '20/20 Saturated',
        status: 'CRITICAL',
        detail: '100% pool utilization with 48 threads queued on HikariCP leases.'
      },
      after: {
        value: '12/35 Utilized',
        status: 'HEALTHY',
        detail: '34% utilization with 23 idle connection buffers remaining.'
      }
    },
    {
      metric: 'Recovery Behavior',
      description: 'Downstream resilience & fault containment',
      before: {
        value: 'Cascading Lock',
        status: 'CRITICAL',
        detail: 'Synchronous thread block required manual pod restart to recover.'
      },
      after: {
        value: 'Auto-Shed (1.4s)',
        status: 'HEALTHY',
        detail: 'Circuit breaker throttled degraded path and recovered in 1.4s.'
      }
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Top Section Header */}
      <SectionHeader
        title="RELIABILITY VERIFICATION"
        description="Replay the exact same controlled failure scenario against the remediated sandbox environment to verify resilience gains before production promotion."
        badge={
          <Badge variant={isComplete ? (outcome === 'FIX_VERIFIED' ? 'green' : 'red') : 'blue'} size="md">
            STAGE 5: VERIFY
          </Badge>
        }
        action={
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button
              variant="secondary"
              size="sm"
              icon={<RotateCcw size={14} />}
              onClick={() => resetVerification()}
            >
              Reset Verification
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={<Activity size={14} />}
              onClick={() => navigate('/')}
            >
              Return to Dashboard
            </Button>
          </div>
        }
      />

      {/* Scenario & Failure Condition Bar */}
      <div
        style={{
          padding: '16px 20px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--bg-app)',
          border: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              backgroundColor: 'var(--google-blue-surface)',
              color: 'var(--google-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--google-blue-border)'
            }}
          >
            <Database size={20} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                Scenario: Database Latency
              </span>
              <Badge variant="neutral" size="sm">
                SANDBOX REPLAY
              </Badge>
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Failure condition: <strong style={{ color: 'var(--text-primary)' }}>Controlled database latency</strong> (800ms HikariCP injection)
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Target:</span>
          <span className="font-mono" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>
            postgresql-primary (sandbox)
          </span>
        </div>
      </div>

      {/* Visual Verification Pipeline Flow */}
      <Card padding="md">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Verification Pipeline
          </h3>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Deterministic Chaos Gate</span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            backgroundColor: 'var(--bg-app)',
            padding: '16px 24px',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            flexWrap: 'wrap'
          }}
        >
          {/* Step 1: SAME FAILURE */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-light)',
                fontWeight: 700,
                fontSize: '13px',
                color: 'var(--text-primary)'
              }}
            >
              SAME FAILURE
            </span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Database Latency</span>
          </div>

          <ArrowRight size={18} color="var(--text-muted)" />

          {/* Step 2: REPLAY */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isVerifying ? 'var(--google-yellow-surface)' : '#FFFFFF',
                border: isVerifying ? '1px solid var(--google-yellow)' : '1px solid var(--border-light)',
                fontWeight: 700,
                fontSize: '13px',
                color: isVerifying ? '#b06000' : 'var(--text-primary)'
              }}
            >
              REPLAY
            </span>
            <span style={{ fontSize: '11px', color: isVerifying ? '#b06000' : 'var(--text-muted)' }}>
              {isVerifying ? 'In Progress...' : 'Chaos Trigger'}
            </span>
          </div>

          <ArrowRight size={18} color="var(--text-muted)" />

          {/* Step 3: BEFORE vs AFTER */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-light)',
                fontWeight: 700,
                fontSize: '13px',
                color: 'var(--text-primary)'
              }}
            >
              BEFORE vs AFTER
            </span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Telemetry Diff</span>
          </div>

          <ArrowRight size={18} color="var(--text-muted)" />

          {/* Step 4: FIX VERIFIED */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isComplete
                  ? outcome === 'FIX_VERIFIED'
                    ? 'var(--google-green-surface)'
                    : 'var(--google-red-surface)'
                  : '#FFFFFF',
                border: isComplete
                  ? outcome === 'FIX_VERIFIED'
                    ? '1px solid var(--google-green-border)'
                    : '1px solid var(--google-red-border)'
                  : '1px solid var(--border-light)',
                fontWeight: 800,
                fontSize: '13px',
                color: isComplete
                  ? outcome === 'FIX_VERIFIED'
                    ? 'var(--google-green)'
                    : 'var(--google-red)'
                  : 'var(--text-muted)'
              }}
            >
              {isComplete ? outcome?.replace('_', ' ') : 'FIX VERIFIED'}
            </span>
            <span style={{ fontSize: '11px', color: isComplete ? 'var(--google-green)' : 'var(--text-muted)' }}>
              {isComplete ? 'Regression Passed' : 'Target Outcome'}
            </span>
          </div>
        </div>
      </Card>

      {/* Main Verification & Replay Action Card */}
      <Card
        padding="lg"
        style={{
          border: isComplete && outcome === 'FIX_VERIFIED' ? '1.5px solid var(--google-green-border)' : '1px solid var(--border-light)',
          backgroundColor: isComplete && outcome === 'FIX_VERIFIED' ? '#FAFCFA' : '#FFFFFF'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-primary)' }}>
              Execute Regression Replay Suite
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px', maxWidth: '620px' }}>
              Replays the exact same 800ms database pool latency injection against the remediated HikariCP pool (35 conns) and circuit breaker.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Button
              variant={isComplete ? 'success' : 'primary'}
              size="lg"
              disabled={isVerifying}
              icon={isComplete ? <CheckCircle2 size={18} /> : <ShieldCheck size={18} />}
              onClick={handleReplay}
              style={{ fontSize: '14px', letterSpacing: '0.04em' }}
            >
              {isVerifying
                ? 'REPLAYING VERIFICATION...'
                : isComplete
                ? 'REPLAY SAME FAILURE AGAIN'
                : 'REPLAY SAME FAILURE'}
            </Button>
          </div>
        </div>

        {/* Live Verifying Progress State */}
        {isVerifying && (
          <div
            style={{
              marginTop: '20px',
              padding: '16px 20px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--google-yellow-surface)',
              border: '1px solid var(--google-yellow)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  border: '2.5px solid #FBBC04',
                  borderTopColor: 'transparent',
                  animation: 'spin 0.8s linear infinite'
                }}
              />
              <strong style={{ fontSize: '14px', color: '#b06000' }}>
                {reproductionMessage || 'Replaying the same database latency scenario...'}
              </strong>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Injecting 800ms latency on PostgreSQL write operations in sandbox. Evaluating circuit-breaker trip latency and upstream 504 suppression...
            </p>
          </div>
        )}

        {/* Complete State Banner: FIX VERIFIED or FIX NOT VERIFIED */}
        {isComplete && (
          <div
            style={{
              marginTop: '20px',
              padding: '16px 20px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: outcome === 'FIX_VERIFIED' ? 'var(--google-green-surface)' : 'var(--google-red-surface)',
              border: outcome === 'FIX_VERIFIED' ? '1.5px solid var(--google-green-border)' : '1.5px solid var(--google-red-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {outcome === 'FIX_VERIFIED' ? (
                <CheckCircle2 size={24} color="var(--google-green)" />
              ) : (
                <XCircle size={24} color="var(--google-red)" />
              )}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      fontSize: '15px',
                      fontWeight: 800,
                      color: outcome === 'FIX_VERIFIED' ? '#137333' : '#c5221f'
                    }}
                  >
                    VERIFICATION COMPLETE — {outcome === 'FIX_VERIFIED' ? 'FIX VERIFIED' : 'FIX NOT VERIFIED'}
                  </span>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {outcome === 'FIX_VERIFIED'
                    ? 'All 4 reliability assertions passed. The system tolerated the controlled latency without upstream cascading timeouts.'
                    : 'Verification suite encountered unexpected errors. Review remediation parameters and retry.'}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setForceFailScenario(!forceFailScenario)}
                style={{
                  fontSize: '11px',
                  color: 'var(--text-muted)',
                  textDecoration: 'underline',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                (Toggle Outcome Test: {forceFailScenario ? 'Show Passed' : 'Simulate Failure'})
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Section: BEFORE vs AFTER */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              BEFORE vs AFTER Telemetry Comparison
            </h3>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Side-by-side resilience performance comparison under identical failure load
            </span>
          </div>

          {/* Prototype disclaimer */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--bg-app)',
              border: '1px solid var(--border-light)',
              fontSize: '11px',
              color: 'var(--text-muted)'
            }}
          >
            <Info size={13} color="var(--google-blue)" />
            <span>Demo telemetry values for UI prototype. Real values stream from backend.</span>
          </div>
        </div>

        {/* Comparison Matrix Cards */}
        <div className="grid grid-cols-2 gap-4">
          {comparisonMetrics.map((item) => (
            <Card key={item.metric} padding="md">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.metric}
                    </h4>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      {item.description}
                    </span>
                  </div>
                  <Badge variant={isComplete && outcome === 'FIX_VERIFIED' ? 'green' : 'neutral'} size="sm">
                    {isComplete && outcome === 'FIX_VERIFIED' ? 'VERIFIED' : 'EVALUATED'}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* BEFORE (Incident State) */}
                  <div
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: '#FFF5F5',
                      border: '1px solid var(--google-red-border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '10px', fontWeight: 800, color: '#c5221f', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        BEFORE (INCIDENT)
                      </span>
                      <Badge variant="red" size="sm">CRITICAL</Badge>
                    </div>

                    <div className="font-mono" style={{ fontSize: '18px', fontWeight: 800, color: 'var(--google-red)' }}>
                      {item.before.value}
                    </div>

                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
                      {item.before.detail}
                    </p>
                  </div>

                  {/* AFTER (Remediated State) */}
                  <div
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: '#F6FCF8',
                      border: '1px solid var(--google-green-border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '10px', fontWeight: 800, color: '#137333', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        AFTER (REMEDIATION)
                      </span>
                      <Badge variant="green" size="sm">PASS</Badge>
                    </div>

                    <div className="font-mono" style={{ fontSize: '18px', fontWeight: 800, color: 'var(--google-green)' }}>
                      {item.after.value}
                    </div>

                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
                      {item.after.detail}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Bottom Summary & Next Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderRadius: 'var(--radius-md)', backgroundColor: '#FFFFFF', border: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Sparkles size={18} color="var(--brand-purple)" />
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
            Full Resilience Workflow Completed: <strong>OBSERVE → REPRODUCE → DIAGNOSE → FIX → VERIFY</strong>
          </span>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/history')}
          >
            Inspect Audit History
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={<ArrowRight size={14} />}
            iconPosition="right"
            onClick={() => navigate('/')}
          >
            Observe Live Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};
