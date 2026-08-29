import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Flame,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Database,
  CreditCard,
  Radio,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Activity
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useIncident } from '../context/IncidentContext';

type ScenarioType = 'DATABASE_LATENCY' | 'PAYMENT_UNAVAILABLE' | 'NETWORK_LATENCY';

export const FailureLab: React.FC = () => {
  const navigate = useNavigate();
  const {
    reproductionState,
    reproductionMessage,
    injectFailure,
    revertFailure,
    isIncidentActive
  } = useIncident();

  const [selectedScenario, setSelectedScenario] = useState<ScenarioType>('DATABASE_LATENCY');
  const [latencyMs, setLatencyMs] = useState<number>(800);

  const isReproducing = reproductionState === 'REPRODUCING';
  const isDetected = reproductionState === 'INCIDENT_DETECTED';

  const scenarios: {
    id: ScenarioType;
    title: string;
    description: string;
    icon: React.ReactNode;
    targetService: string;
    risk: 'LOW' | 'MEDIUM' | 'HIGH';
    color: string;
  }[] = [
    {
      id: 'DATABASE_LATENCY',
      title: 'Database Latency',
      description: 'Injects controlled connection acquisition delay on PostgreSQL primary replica in isolated sandbox.',
      icon: <Database size={20} />,
      targetService: 'PostgreSQL',
      risk: 'HIGH',
      color: '#FBBC04'
    },
    {
      id: 'PAYMENT_UNAVAILABLE',
      title: 'Payment Service Unavailable',
      description: 'Simulates complete 503 outage on payment authorization worker pods with zero ingress retry shedding.',
      icon: <CreditCard size={20} />,
      targetService: 'Payment Service',
      risk: 'HIGH',
      color: '#EA4335'
    },
    {
      id: 'NETWORK_LATENCY',
      title: 'Network / API Latency',
      description: 'Injects +1200ms round-trip latency and 150ms packet jitter on edge API Gateway ingress controller.',
      icon: <Radio size={20} />,
      targetService: 'API Gateway',
      risk: 'MEDIUM',
      color: '#4285F4'
    }
  ];

  const handleInject = () => {
    const scenario = scenarios.find((s) => s.id === selectedScenario);
    injectFailure(scenario ? scenario.title : 'Database Latency', {
      latencyMs: latencyMs,
      targetService: scenario ? scenario.targetService : 'PostgreSQL'
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Page Header */}
      <SectionHeader
        title="FAILURE LAB"
        description="Select and simulate a controlled failure scenario inside an isolated sandbox to deterministically observe resilience behavior."
        badge={
          <Badge variant="yellow" size="md">
            STAGE 2: REPRODUCE
          </Badge>
        }
        action={
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button
              variant="secondary"
              size="sm"
              icon={<RotateCcw size={14} />}
              onClick={() => revertFailure()}
            >
              Reset Baseline State
            </Button>
            {isIncidentActive && (
              <Button
                variant="purple"
                size="sm"
                icon={<Activity size={14} />}
                onClick={() => navigate('/diagnosis')}
              >
                Inspect AI Diagnosis
              </Button>
            )}
          </div>
        }
      />

      {/* Prominent Sandbox Isolation Banner */}
      <div
        style={{
          padding: '14px 20px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: '#E8F0FE',
          border: '1.5px solid #AECBFA',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldCheck size={20} color="var(--google-blue)" />
          <div>
            <strong style={{ fontSize: '13px', color: '#1a73e8' }}>
              Sandbox only — no production impact.
            </strong>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', marginLeft: '6px' }}>
              All fault injection scenarios execute strictly within mock sandbox container boundaries with guaranteed auto-rollback.
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            className="font-mono"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              padding: '3px 10px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: '#FFFFFF',
              color: '#1a73e8',
              border: '1px solid #AECBFA'
            }}
          >
            ENVIRONMENT: ISOLATED SANDBOX
          </span>
        </div>
      </div>

      {/* Main Grid: Scenario Selector & Live Injection Console */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column: Select Scenario & Configure (7 cols) */}
        <div className="col-span-7" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Card padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sliders size={18} color="var(--google-blue)" />
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Select Failure Scenario
                </h3>
              </div>
              <Badge variant="neutral" size="sm">
                3 Scenarios Ready
              </Badge>
            </div>

            {/* Scenario Selection Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              {scenarios.map((scenario) => {
                const isSelected = selectedScenario === scenario.id;
                return (
                  <div
                    key={scenario.id}
                    onClick={() => setSelectedScenario(scenario.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      padding: '16px',
                      borderRadius: 'var(--radius-lg)',
                      border: isSelected ? '2px solid var(--google-blue)' : '1px solid var(--border-light)',
                      backgroundColor: isSelected ? 'var(--google-blue-surface)' : '#FFFFFF',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      boxShadow: isSelected ? '0 2px 8px rgba(66, 133, 244, 0.15)' : 'none'
                    }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        backgroundColor: isSelected ? '#FFFFFF' : 'var(--bg-app)',
                        color: scenario.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      {scenario.icon}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: 700, color: isSelected ? 'var(--google-blue-hover)' : 'var(--text-primary)' }}>
                          {scenario.title}
                        </h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="font-mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                            Target: {scenario.targetService}
                          </span>
                          <Badge variant={scenario.risk === 'HIGH' ? 'red' : 'blue'} size="sm">
                            {scenario.risk}
                          </Badge>
                        </div>
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.4 }}>
                        {scenario.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Parameter Inputs for Selected Scenario */}
            <div
              style={{
                padding: '18px 20px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--bg-app)',
                border: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}
            >
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Scenario Parameters: {selectedScenario === 'DATABASE_LATENCY' ? 'Database Latency' : selectedScenario === 'PAYMENT_UNAVAILABLE' ? 'Payment Outage' : 'API Latency'}
              </h4>

              {/* Latency Input [ 800 ms ] */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Latency
                  </label>
                  <span className="font-mono" style={{ fontSize: '14px', fontWeight: 700, color: 'var(--google-blue)' }}>
                    [ {latencyMs} ms ]
                  </span>
                </div>

                {/* Quick preset chips */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  {[400, 800, 1200, 1850].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setLatencyMs(preset)}
                      style={{
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: latencyMs === preset ? '1px solid var(--google-blue)' : '1px solid var(--border-subtle)',
                        backgroundColor: latencyMs === preset ? 'var(--google-blue-surface)' : '#FFFFFF',
                        color: latencyMs === preset ? 'var(--google-blue)' : 'var(--text-secondary)'
                      }}
                    >
                      {preset} ms
                    </button>
                  ))}
                </div>

                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="50"
                  value={latencyMs}
                  onChange={(e) => setLatencyMs(Number(e.target.value))}
                  style={{ width: '100%', cursor: 'pointer' }}
                />
              </div>

              {/* Environment Tag */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Environment:
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#1a73e8',
                    backgroundColor: 'var(--google-blue-surface)',
                    padding: '2px 10px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--google-blue-border)'
                  }}
                >
                  ISOLATED SANDBOX
                </span>
              </div>

              {/* Main Injection Trigger Button */}
              <div style={{ marginTop: '8px' }}>
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={isReproducing}
                  icon={isReproducing ? undefined : <Flame size={18} />}
                  onClick={handleInject}
                  style={{
                    backgroundColor: isReproducing ? 'var(--google-yellow-dark)' : 'var(--google-blue)',
                    fontSize: '14px',
                    letterSpacing: '0.04em'
                  }}
                >
                  {isReproducing ? 'INJECTING REPRODUCTION...' : 'INJECT FAILURE'}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Live Reproduction Monitor Console (5 cols) */}
        <div className="col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Live Reproduction State Machine Card */}
          <Card
            padding="md"
            style={{
              border: isReproducing
                ? '2px solid var(--google-yellow)'
                : isDetected
                ? '2px solid var(--google-red)'
                : '1px solid var(--border-light)',
              backgroundColor: isReproducing
                ? '#FFFDF5'
                : isDetected
                ? '#FFF8F8'
                : '#FFFFFF'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={18} color={isReproducing ? '#b06000' : isDetected ? 'var(--google-red)' : 'var(--google-blue)'} />
                <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase' }}>
                  Reproduction State
                </h3>
              </div>
              <Badge
                variant={isReproducing ? 'yellow' : isDetected ? 'red' : 'green'}
                size="sm"
              >
                {reproductionState}
              </Badge>
            </div>

            {/* State 1: REPRODUCING */}
            {isReproducing && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '12px 0' }}>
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
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#b06000' }}>
                    {reproductionMessage || 'Injecting controlled database latency...'}
                  </span>
                </div>

                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  Executing mock fault injection payload inside isolated sandbox container. Awaiting downstream cascade on Payment Service...
                </p>

                {/* Progress bar animation */}
                <div style={{ width: '100%', height: '6px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--border-light)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: '75%',
                      height: '100%',
                      backgroundColor: 'var(--google-yellow)',
                      borderRadius: 'var(--radius-full)',
                      animation: 'pulse-subtle 1.2s ease-in-out infinite'
                    }}
                  />
                </div>
              </div>
            )}

            {/* State 2: INCIDENT DETECTED */}
            {isDetected && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '8px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <AlertTriangle size={20} color="var(--google-red)" />
                  <div>
                    <span style={{ fontSize: '14px', fontWeight: 800, color: '#c5221f' }}>
                      INCIDENT DETECTED
                    </span>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                      Database Latency (800ms) reproduced deterministically.
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--google-red-border)',
                    fontSize: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Status:</span>
                    <strong style={{ color: '#c5221f' }}>INVESTIGATING</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Affected:</span>
                    <span className="font-mono">Payment Service, Order Service</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Root Node:</span>
                    <span className="font-mono">postgresql-primary</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <Button
                    variant="purple"
                    size="sm"
                    fullWidth
                    icon={<Activity size={13} />}
                    onClick={() => navigate('/diagnosis')}
                  >
                    AI Diagnosis (RCA)
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    fullWidth
                    icon={<ArrowRight size={13} />}
                    iconPosition="right"
                    onClick={() => navigate('/incidents')}
                  >
                    View Incidents
                  </Button>
                </div>
              </div>
            )}

            {/* State 3: IDLE / Normal */}
            {!isReproducing && !isDetected && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '10px 0', textAlign: 'center', alignItems: 'center' }}>
                <CheckCircle2 size={28} color="var(--google-green)" />
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Ready for Injection
                  </h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Select a failure scenario on the left and click Inject Failure to reproduce telemetry anomalies.
                  </p>
                </div>
              </div>
            )}
          </Card>

          {/* Sandbox Architecture & Rollback Information Card */}
          <Card padding="md">
            <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Layers size={16} color="var(--google-blue)" />
              Deterministic Reproduction Engine
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--google-blue)', marginTop: '6px', flexShrink: 0 }} />
                <span>
                  <strong>Isolated Mock Container:</strong> Injections run inside isolated virtual mock namespaces without affecting teammate branches or live databases.
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--google-green)', marginTop: '6px', flexShrink: 0 }} />
                <span>
                  <strong>Safety Auto-Rollback:</strong> Injections automatically revert upon test completion or manual emergency reset.
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--brand-purple)', marginTop: '6px', flexShrink: 0 }} />
                <span>
                  <strong>API Extensible:</strong> The injection trigger connects cleanly to future fault-injection controllers (`POST /api/v1/chaos/inject`).
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
