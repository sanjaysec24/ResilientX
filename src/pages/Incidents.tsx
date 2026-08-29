import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Activity,
  Flame,
  Search,
  Server,
  Zap
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EngineeringEvidence } from '../components/observability/EngineeringEvidence';
import { useIncident } from '../context/IncidentContext';
import { MOCK_INCIDENTS } from '../mock/mockData';
import { WorkflowStage } from '../types';

export const Incidents: React.FC = () => {
  const navigate = useNavigate();
  const { isIncidentActive, activeIncident } = useIncident();
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredIncidents = MOCK_INCIDENTS.filter((inc) => {
    const matchesSev = selectedSeverity === 'ALL' || inc.severity === selectedSeverity;
    const matchesQuery =
      inc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSev && matchesQuery;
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <SectionHeader
        title="Incident Detection & Engineering Evidence"
        description="Real-time software failure detection. Correlated metrics, structured logs, distributed trace spans, and critical dependency topology."
        badge={
          <Badge variant={isIncidentActive ? 'red' : 'blue'} size="md">
            STAGE 1: OBSERVE → INCIDENT DETECTION
          </Badge>
        }
        action={
          <Button
            variant="purple"
            size="sm"
            icon={<Activity size={14} />}
            onClick={() => navigate('/diagnosis')}
          >
            Launch AI Diagnosis
          </Button>
        }
      />

      {/* 1. PRIMARY ACTIVE INCIDENT BANNER (Database Latency) */}
      {isIncidentActive && activeIncident ? (
        <Card
          padding="none"
          style={{
            border: '2px solid var(--google-red-border)',
            backgroundColor: '#FFFFFF',
            boxShadow: '0 4px 14px rgba(234, 67, 53, 0.12)',
            overflow: 'hidden'
          }}
        >
          {/* Header Strip */}
          <div
            style={{
              padding: '16px 24px',
              backgroundColor: 'var(--google-red)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  padding: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <AlertTriangle size={20} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      backgroundColor: '#FFFFFF',
                      color: '#c5221f',
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-full)'
                    }}
                  >
                    INCIDENT DETECTED
                  </span>
                  <span className="font-mono" style={{ fontSize: '13px', fontWeight: 700 }}>
                    {activeIncident.id}
                  </span>
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, margin: '4px 0 0 0', letterSpacing: '-0.02em' }}>
                  {activeIncident.title}
                </h2>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.2)',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '12px',
                  fontWeight: 700
                }}
              >
                SEVERITY: {activeIncident.severity}
              </span>
              <span
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: 'var(--text-primary)',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '12px',
                  fontWeight: 700
                }}
              >
                STATUS: {activeIncident.status}
              </span>
            </div>
          </div>

          {/* Incident Overview & Signals Body */}
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Top Grid: Affected Services & Detected Signals */}
            <div className="grid grid-cols-2 gap-4">
              {/* Affected Services Card */}
              <div
                style={{
                  padding: '16px 20px',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--bg-app)',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Server size={16} color="var(--google-blue)" />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Affected Services
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {activeIncident.affectedServices?.map((svc) => (
                    <div
                      key={svc}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: '#FFFFFF',
                        border: '1px solid var(--google-red-border)',
                        color: '#c5221f',
                        fontSize: '13px',
                        fontWeight: 700
                      }}
                    >
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--google-red)' }} />
                      <span className="font-mono">{svc}</span>
                      <Badge variant="red" size="sm">DEGRADED</Badge>
                    </div>
                  ))}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 12px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--google-red-surface)',
                      border: '1px solid var(--google-red-border)',
                      color: 'var(--google-red)',
                      fontSize: '13px',
                      fontWeight: 700
                    }}
                  >
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--google-red)' }} />
                    <span className="font-mono">PostgreSQL (Primary Root)</span>
                    <Badge variant="red" size="sm">CRITICAL</Badge>
                  </div>
                </div>
              </div>

              {/* Detected Signals Card */}
              <div
                style={{
                  padding: '16px 20px',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--google-red-surface)',
                  border: '1px solid var(--google-red-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Zap size={16} color="var(--google-red)" />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#c5221f', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Detected Telemetry Signals
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {activeIncident.signals?.map((signal, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: 'var(--text-primary)'
                      }}
                    >
                      <AlertTriangle size={14} color="var(--google-red)" />
                      <span>{signal}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary Context */}
            <div
              style={{
                padding: '14px 18px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-app)',
                border: '1px solid var(--border-light)',
                fontSize: '13px',
                color: 'var(--text-primary)',
                lineHeight: 1.5
              }}
            >
              <strong>Incident Summary:</strong> {activeIncident.summary}
              <div style={{ marginTop: '4px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <strong>Telemetry Anomaly:</strong> <span className="font-mono">{activeIncident.telemetryAnomaly}</span>
              </div>
            </div>

            {/* Action Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
                <span>Root Node: <strong className="font-mono" style={{ color: 'var(--text-primary)' }}>{activeIncident.service}</strong></span>
                <span>•</span>
                <span>Detected: {activeIncident.createdAt}</span>
                <span>•</span>
                <span>Duration: {activeIncident.duration}</span>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <Button
                  variant="secondary"
                  size="md"
                  icon={<Flame size={15} />}
                  onClick={() => navigate('/failure-lab')}
                >
                  Reproduce in Failure Lab
                </Button>
                <Button
                  variant="purple"
                  size="md"
                  icon={<Activity size={15} />}
                  onClick={() => navigate('/diagnosis')}
                >
                  Run AI Root Cause Diagnosis
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ) : null}

      {/* 2. CORRELATED ENGINEERING EVIDENCE PANEL */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="var(--google-blue)" />
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>
              Correlated Engineering Evidence Console
            </h3>
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Telemetry Correlated across Metrics, Logs, Traces & Critical Topology Path
          </span>
        </div>

        <EngineeringEvidence />
      </div>

      {/* 3. INCIDENT HISTORY & QUEUE */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>
            All Detected Incidents
          </h3>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            {filteredIncidents.length} Records
          </span>
        </div>

        {/* Filter and Search Controls */}
        <Card padding="sm">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 300px' }}>
              <Search size={16} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Filter by title, service name, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '13px',
                  fontFamily: 'var(--font-sans)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'transparent'
                }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginRight: '4px' }}>
                Severity:
              </span>
              {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => {
                const isSelected = selectedSeverity === sev;
                return (
                  <button
                    key={sev}
                    onClick={() => setSelectedSeverity(sev)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '11px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: isSelected ? '1px solid var(--google-blue)' : '1px solid var(--border-light)',
                      backgroundColor: isSelected ? 'var(--google-blue-surface)' : '#FFFFFF',
                      color: isSelected ? 'var(--google-blue-hover)' : 'var(--text-secondary)'
                    }}
                  >
                    {sev}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Incidents List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {filteredIncidents.map((incident) => (
            <Card key={incident.id} padding="md">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <Badge
                      variant={
                        incident.severity === 'HIGH' || incident.severity === 'SEV-1'
                          ? 'red'
                          : incident.severity === 'MEDIUM' || incident.severity === 'SEV-2'
                          ? 'yellow'
                          : 'blue'
                      }
                      size="md"
                    >
                      {incident.severity}
                    </Badge>
                    <span className="font-mono" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {incident.id}
                    </span>
                    <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {incident.title}
                    </h4>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Badge variant={getStageBadgeVariant(incident.stage)} size="sm">
                      Workflow: {incident.stage}
                    </Badge>
                    <Badge variant="outline" size="sm">
                      Status: {incident.status}
                    </Badge>
                  </div>
                </div>

                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {incident.summary}
                </p>

                <div
                  style={{
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-app)',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12px'
                  }}
                >
                  <AlertTriangle size={14} color="var(--google-red)" />
                  <span style={{ color: 'var(--text-secondary)' }}>Anomaly:</span>
                  <span className="font-mono" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {incident.telemetryAnomaly}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                    paddingTop: '6px',
                    borderTop: '1px solid var(--border-light)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '11px', color: 'var(--text-muted)' }}>
                    <span>Service: <strong style={{ color: 'var(--text-primary)' }}>{incident.service}</strong></span>
                    <span>•</span>
                    <span>Detected: {incident.createdAt}</span>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Activity size={13} />}
                    onClick={() => navigate('/diagnosis')}
                  >
                    Inspect Diagnosis
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
