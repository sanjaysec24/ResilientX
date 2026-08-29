import React, { useState } from 'react';
import {
  Activity,
  FileText,
  GitCommit,
  Network,
  Search,
  Copy,
  Check,
  AlertTriangle,
  AlertCircle
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { StatusIndicator } from '../ui/StatusIndicator';
import { useIncident } from '../../context/IncidentContext';

export const EngineeringEvidence: React.FC = () => {
  const { traces, logs, metrics, topologyNodes, isIncidentActive, activeIncident } = useIncident();
  const [activeTab, setActiveTab] = useState<'METRICS' | 'LOGS' | 'TRACES' | 'TOPOLOGY'>('TRACES');
  const [logFilter, setLogFilter] = useState<string>('ALL');
  const [logSearch, setLogSearch] = useState<string>('');
  const [selectedTraceId, setSelectedTraceId] = useState<string>(traces[0]?.traceId || '');
  const [copiedTraceId, setCopiedTraceId] = useState<string | null>(null);

  const selectedTrace = traces.find((t) => t.traceId === selectedTraceId) || traces[0];

  const filteredLogs = logs.filter((l) => {
    const matchesLevel = logFilter === 'ALL' || l.level === logFilter;
    const matchesSearch =
      l.message.toLowerCase().includes(logSearch.toLowerCase()) ||
      l.service.toLowerCase().includes(logSearch.toLowerCase()) ||
      (l.traceId && l.traceId.toLowerCase().includes(logSearch.toLowerCase()));
    return matchesLevel && matchesSearch;
  });

  const handleCopyTrace = (traceId: string) => {
    navigator.clipboard.writeText(traceId);
    setCopiedTraceId(traceId);
    setTimeout(() => setCopiedTraceId(null), 2000);
  };

  return (
    <Card padding="none">
      {/* Evidence Banner when Incident is active */}
      {isIncidentActive && activeIncident && (
        <div
          style={{
            padding: '10px 20px',
            backgroundColor: 'var(--google-red-surface)',
            borderBottom: '1px solid var(--google-red-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={16} color="var(--google-red)" />
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#c5221f' }}>
              Correlated Engineering Evidence for: {activeIncident.title} ({activeIncident.severity})
            </span>
          </div>
          <span style={{ fontSize: '11px', color: '#c5221f', fontWeight: 600 }}>
            {activeIncident.signals?.length} Telemetry Signals Detected
          </span>
        </div>
      )}

      {/* Tab Navigation Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-light)',
          padding: '0 20px',
          backgroundColor: '#FFFFFF',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', gap: '4px' }}>
          {[
            {
              key: 'METRICS',
              label: 'METRICS',
              sub: isIncidentActive ? 'Database latency increased' : 'Time-Series',
              icon: <Activity size={15} />,
              alert: isIncidentActive
            },
            {
              key: 'LOGS',
              label: 'LOGS',
              sub: isIncidentActive ? 'Database timeout detected' : `${logs.length} Events`,
              icon: <FileText size={15} />,
              alert: isIncidentActive
            },
            {
              key: 'TRACES',
              label: 'TRACES',
              sub: isIncidentActive ? 'Order → Payment → PostgreSQL' : 'OTel Waterfall',
              icon: <GitCommit size={15} />,
              alert: isIncidentActive
            },
            {
              key: 'TOPOLOGY',
              label: 'TOPOLOGY',
              sub: isIncidentActive ? 'PostgreSQL Critical Path' : '5 Nodes',
              icon: <Network size={15} />,
              alert: isIncidentActive
            }
          ].map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 16px',
                  fontSize: '13px',
                  fontWeight: isActive ? 700 : 600,
                  color: isActive
                    ? tab.alert
                      ? 'var(--google-red)'
                      : 'var(--google-blue)'
                    : 'var(--text-secondary)',
                  border: 'none',
                  backgroundColor: 'transparent',
                  borderBottom: isActive
                    ? tab.alert
                      ? '3px solid var(--google-red)'
                      : '3px solid var(--google-blue)'
                    : '3px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    padding: '1px 6px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: isActive
                      ? tab.alert
                        ? 'var(--google-red-surface)'
                        : 'var(--google-blue-surface)'
                      : 'var(--bg-app)',
                    color: isActive
                      ? tab.alert
                        ? '#c5221f'
                        : 'var(--google-blue)'
                      : 'var(--text-muted)'
                  }}
                >
                  {tab.sub}
                </span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Collector:</span>
          <Badge variant={isIncidentActive ? 'red' : 'purple'} size="sm">
            {isIncidentActive ? 'Real-Time Anomaly Capture' : 'OpenTelemetry Collector'}
          </Badge>
        </div>
      </div>

      {/* Tab 1: METRICS */}
      {activeTab === 'METRICS' && (
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {isIncidentActive && (
            <div
              style={{
                padding: '12px 16px',
                backgroundColor: 'var(--google-red-surface)',
                border: '1px solid var(--google-red-border)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <AlertCircle size={18} color="var(--google-red)" />
              <div>
                <strong style={{ fontSize: '13px', color: '#c5221f' }}>
                  Signal Detected: Database latency increased
                </strong>
                <p style={{ fontSize: '12px', color: 'var(--text-primary)', marginTop: '2px' }}>
                  PostgreSQL P99 response time spiked to <strong>1,850ms</strong> (baseline 3.8ms). Active HikariCP connection pool is fully saturated (20/20 active connections).
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            {metrics.map((m) => (
              <div
                key={m.title}
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: m.isPositive ? 'var(--bg-app)' : 'var(--google-red-surface)',
                  border: m.isPositive ? '1px solid var(--border-light)' : '1px solid var(--google-red-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                    {m.title}
                  </span>
                  <Badge variant={m.isPositive ? 'blue' : 'red'} size="sm">
                    {m.badgeText}
                  </Badge>
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    color: m.isPositive ? 'var(--text-primary)' : 'var(--google-red)'
                  }}
                >
                  {m.value}
                </div>
                <div
                  style={{
                    fontSize: '11px',
                    color: m.isPositive ? 'var(--google-green)' : 'var(--google-red)',
                    fontWeight: 600
                  }}
                >
                  {m.changeLabel}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  {m.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: LOGS */}
      {activeTab === 'LOGS' && (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {isIncidentActive && (
            <div
              style={{
                padding: '10px 20px',
                backgroundColor: 'var(--google-red-surface)',
                borderBottom: '1px solid var(--google-red-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12px',
                color: '#c5221f'
              }}
            >
              <AlertCircle size={15} color="var(--google-red)" />
              <strong>Signal Detected: Database timeout detected</strong>
              <span>— Caught SQLTransientConnectionException in HikariPool connection pool</span>
            </div>
          )}

          {/* Filter & Search Bar */}
          <div
            style={{
              padding: '12px 20px',
              backgroundColor: 'var(--bg-app)',
              borderBottom: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 280px' }}>
              <Search size={15} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Search log messages, services, trace IDs..."
                value={logSearch}
                onChange={(e) => setLogSearch(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '12px',
                  backgroundColor: 'transparent',
                  fontFamily: 'var(--font-sans)',
                  color: 'var(--text-primary)'
                }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>Level:</span>
              {['ALL', 'INFO', 'WARN', 'ERROR', 'DEBUG'].map((lvl) => {
                const isSelected = logFilter === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => setLogFilter(lvl)}
                    style={{
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '11px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: isSelected ? '1px solid var(--google-blue)' : '1px solid var(--border-light)',
                      backgroundColor: isSelected ? 'var(--google-blue-surface)' : '#FFFFFF',
                      color: isSelected ? 'var(--google-blue)' : 'var(--text-secondary)'
                    }}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Log Stream Output */}
          <div
            style={{
              backgroundColor: '#1E293B',
              color: '#F8FAFC',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              padding: '16px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              maxHeight: '340px',
              overflowY: 'auto'
            }}
          >
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  lineHeight: 1.5,
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  paddingBottom: '6px'
                }}
              >
                <span style={{ color: '#94A3B8', fontSize: '11px', flexShrink: 0 }}>
                  {log.timestamp}
                </span>

                <span
                  style={{
                    color:
                      log.level === 'ERROR'
                        ? '#F87171'
                        : log.level === 'WARN'
                        ? '#FBBF24'
                        : log.level === 'INFO'
                        ? '#60A5FA'
                        : '#94A3B8',
                    fontWeight: 700,
                    fontSize: '11px',
                    flexShrink: 0
                  }}
                >
                  [{log.level}]
                </span>

                <span style={{ color: '#C084FC', fontWeight: 600, flexShrink: 0 }}>
                  {log.service}:
                </span>

                <span style={{ flex: 1, color: '#E2E8F0' }}>
                  {log.message}
                </span>

                {log.traceId && (
                  <span
                    onClick={() => {
                      setSelectedTraceId(log.traceId!);
                      setActiveTab('TRACES');
                    }}
                    style={{
                      fontSize: '10px',
                      color: '#38BDF8',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      flexShrink: 0
                    }}
                  >
                    {log.traceId}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: DISTRIBUTED TRACES */}
      {activeTab === 'TRACES' && selectedTrace && (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {isIncidentActive && (
            <div
              style={{
                padding: '10px 20px',
                backgroundColor: 'var(--google-red-surface)',
                borderBottom: '1px solid var(--google-red-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12px',
                color: '#c5221f'
              }}
            >
              <AlertCircle size={15} color="var(--google-red)" />
              <strong>Distributed Trace Anomaly: Order → Payment → PostgreSQL</strong>
              <span>— 1,810ms bottleneck stalled in PostgreSQL transaction lease</span>
            </div>
          )}

          {/* Trace Selector Bar */}
          <div
            style={{
              padding: '12px 20px',
              backgroundColor: 'var(--bg-app)',
              borderBottom: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Select Trace:
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                {traces.map((trace) => {
                  const isSelected = trace.traceId === selectedTraceId;
                  return (
                    <button
                      key={trace.traceId}
                      onClick={() => setSelectedTraceId(trace.traceId)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: isSelected
                          ? trace.hasError
                            ? '1px solid var(--google-red)'
                            : '1px solid var(--google-blue)'
                          : '1px solid var(--border-light)',
                        backgroundColor: isSelected
                          ? trace.hasError
                            ? 'var(--google-red-surface)'
                            : 'var(--google-blue-surface)'
                          : '#FFFFFF',
                        color: isSelected
                          ? trace.hasError
                            ? '#c5221f'
                            : 'var(--google-blue)'
                          : 'var(--text-secondary)'
                      }}
                    >
                      <span className="font-mono">{trace.traceId}</span>
                      {trace.hasError && <Badge variant="red" size="sm">504 ERROR</Badge>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => handleCopyTrace(selectedTrace.traceId)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--google-blue)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                {copiedTraceId === selectedTrace.traceId ? <Check size={13} /> : <Copy size={13} />}
                {copiedTraceId === selectedTrace.traceId ? 'Copied Trace ID' : 'Copy Trace ID'}
              </button>
              <Badge variant={selectedTrace.hasError ? 'red' : 'green'} size="sm">
                Total Duration: {selectedTrace.totalDurationMs}ms
              </Badge>
            </div>
          </div>

          {/* Trace Waterfall Header */}
          <div
            style={{
              padding: '10px 20px',
              borderBottom: '1px solid var(--border-light)',
              display: 'grid',
              gridTemplateColumns: '320px 1fr 100px',
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              backgroundColor: '#FAFCFF'
            }}
          >
            <div>Service & Span Operation</div>
            <div>Timeline Waterfall (0ms → {selectedTrace.totalDurationMs}ms)</div>
            <div style={{ textAlign: 'right' }}>Duration</div>
          </div>

          {/* Span Waterfall Rows */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {selectedTrace.spans.map((span) => {
              const leftPercent = (span.startTimeOffsetMs / selectedTrace.totalDurationMs) * 100;
              const widthPercent = Math.max((span.durationMs / selectedTrace.totalDurationMs) * 100, 3);
              const isError = span.statusCode === 'ERROR';

              return (
                <div
                  key={span.id}
                  style={{
                    padding: '12px 20px',
                    borderBottom: '1px solid var(--border-light)',
                    display: 'grid',
                    gridTemplateColumns: '320px 1fr 100px',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '12px',
                    backgroundColor: isError ? '#FFF9F9' : '#FFFFFF',
                    transition: 'background-color 0.1s ease'
                  }}
                >
                  {/* Service & Span Name */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: isError ? 'var(--google-red)' : 'var(--google-green)'
                        }}
                      />
                      <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '11px' }}>
                        {span.serviceName}
                      </span>
                      {isError && <Badge variant="red" size="sm">ERROR</Badge>}
                    </div>
                    <span className="font-mono" style={{ fontSize: '11px', color: isError ? '#c5221f' : 'var(--text-secondary)' }}>
                      {span.operationName}
                    </span>
                  </div>

                  {/* Waterfall Bar */}
                  <div style={{ position: 'relative', height: '24px', display: 'flex', alignItems: 'center' }}>
                    <div style={{ position: 'absolute', width: '100%', height: '1px', backgroundColor: 'var(--border-light)' }} />

                    <div
                      style={{
                        position: 'absolute',
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                        height: '14px',
                        borderRadius: '4px',
                        backgroundColor: isError ? 'var(--google-red)' : '#60A5FA',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        paddingLeft: '4px'
                      }}
                    >
                      <span style={{ fontSize: '9px', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                        {span.durationMs}ms
                      </span>
                    </div>
                  </div>

                  {/* Duration label */}
                  <div style={{ textAlign: 'right' }}>
                    <span
                      className="font-mono"
                      style={{
                        fontWeight: 700,
                        color: isError ? 'var(--google-red)' : 'var(--text-primary)'
                      }}
                    >
                      {span.durationMs}ms
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 4: TOPOLOGY MATRIX */}
      {activeTab === 'TOPOLOGY' && (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {isIncidentActive && (
            <div
              style={{
                padding: '12px 20px',
                backgroundColor: 'var(--google-red-surface)',
                borderBottom: '1px solid var(--google-red-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12px',
                color: '#c5221f'
              }}
            >
              <AlertCircle size={16} color="var(--google-red)" />
              <strong>Topological Finding: PostgreSQL is on the critical dependency path.</strong>
              <span>— Single bottleneck impacting upstream Payment Service and Order Service.</span>
            </div>
          )}

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr
                  style={{
                    borderBottom: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-app)',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: 'var(--text-secondary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em'
                  }}
                >
                  <th style={{ padding: '12px 20px' }}>Topology Node</th>
                  <th style={{ padding: '12px 16px' }}>Dependency Role</th>
                  <th style={{ padding: '12px 16px' }}>Round-Trip Latency</th>
                  <th style={{ padding: '12px 16px' }}>Error Rate</th>
                  <th style={{ padding: '12px 20px', textAlign: 'right' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {topologyNodes.map((node, idx) => (
                  <tr
                    key={node.id}
                    style={{
                      borderBottom: idx < topologyNodes.length - 1 ? '1px solid var(--border-light)' : 'none',
                      fontSize: '13px',
                      backgroundColor: node.status === 'CRITICAL' ? '#FFF5F5' : node.status === 'DEGRADED' ? '#FFFCF5' : '#FFFFFF'
                    }}
                  >
                    <td style={{ padding: '12px 20px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="font-mono" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                            {node.name}
                          </span>
                          {node.isCriticalDependency && (
                            <Badge variant="red" size="sm">
                              CRITICAL PATH
                            </Badge>
                          )}
                        </div>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{node.host}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <Badge variant="neutral" size="sm">{node.type.toUpperCase()}</Badge>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span
                        className="font-mono"
                        style={{
                          fontWeight: 600,
                          color: node.status === 'CRITICAL' ? 'var(--google-red)' : node.status === 'DEGRADED' ? '#b06000' : 'var(--google-blue)'
                        }}
                      >
                        {node.latency}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span
                        className="font-mono"
                        style={{
                          fontWeight: 600,
                          color: node.status === 'CRITICAL' ? 'var(--google-red)' : 'var(--text-secondary)'
                        }}
                      >
                        {node.errorRate}
                      </span>
                    </td>
                    <td style={{ padding: '12px 20px', textAlign: 'right' }}>
                      <StatusIndicator status={node.status} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Card>
  );
};
