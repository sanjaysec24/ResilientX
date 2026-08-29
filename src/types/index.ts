// Core Types for ResilientX Platform

export type WorkflowStage = 'OBSERVE' | 'REPRODUCE' | 'DIAGNOSE' | 'FIX' | 'VERIFY';

export type ServiceStatus = 'HEALTHY' | 'DEGRADED' | 'CRITICAL' | 'OBSERVING';

export type IncidentSeverity = 'HIGH' | 'MEDIUM' | 'LOW' | 'CRITICAL' | 'SEV-1' | 'SEV-2' | 'SEV-3' | 'SEV-4';

export type IncidentStatus = 
  | 'OPEN' 
  | 'INVESTIGATING' 
  | 'REPRODUCED' 
  | 'FIXED' 
  | 'VERIFIED' 
  | 'INCIDENT DETECTED' 
  | 'FIX APPROVED';

export type ExperimentType = 
  | 'NETWORK_LATENCY' 
  | 'POD_TERMINATION' 
  | 'MEMORY_PRESSURE' 
  | 'PACKET_LOSS' 
  | 'DATABASE_TIMEOUT' 
  | 'CASCADING_RETRY_STORM';

export type ExperimentStatus = 'IDLE' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'REVERTED';

export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

export interface TopologyNode {
  id: string;
  name: string;
  type: 'client' | 'gateway' | 'service' | 'database';
  status: ServiceStatus;
  protocol: string;
  latency: string;
  rpm: string;
  errorRate: string;
  host: string;
  version?: string;
  details?: string;
  isCriticalDependency?: boolean;
}

export interface TraceSpan {
  id: string;
  serviceName: string;
  operationName: string;
  startTimeOffsetMs: number;
  durationMs: number;
  statusCode: 'OK' | 'ERROR';
  protocol: string;
  tags: Record<string, string>;
  children?: TraceSpan[];
}

export interface DistributedTrace {
  traceId: string;
  rootService: string;
  endpoint: string;
  totalDurationMs: number;
  timestamp: string;
  spans: TraceSpan[];
  hasError?: boolean;
}

export interface TelemetryLog {
  id: string;
  timestamp: string;
  level: LogLevel;
  service: string;
  traceId?: string;
  message: string;
  metadata?: Record<string, string | number>;
}

export interface SystemHealthSummary {
  status: 'HEALTHY' | 'WARNING' | 'CRITICAL';
  statusLabel: string;
  uptime: string;
  totalComponents: number;
  healthyComponents: number;
  lastEvaluated: string;
  message: string;
}

export interface ServiceHealth {
  id: string;
  name: string;
  category: string;
  status: ServiceStatus;
  uptime: string;
  latencyP99: string;
  errorRate: string;
  activeIncidentsCount: number;
  lastChecked: string;
}

export interface Incident {
  id: string;
  title: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  service: string;
  affectedServices?: string[];
  signals?: string[];
  stage: WorkflowStage;
  createdAt: string;
  duration: string;
  rootCauseCategory: string;
  summary: string;
  telemetryAnomaly: string;
  evidenceSummary?: {
    metrics: string;
    logs: string;
    traces: string;
    topology: string;
  };
}

export interface ChaosExperiment {
  id: string;
  name: string;
  type: ExperimentType;
  targetService: string;
  status: ExperimentStatus;
  intensity: string;
  durationSeconds: number;
  hypothesis: string;
  safetyRollbackGuaranteed: boolean;
  lastRunTime?: string;
  resultSummary?: string;
}

export interface DiagnosisFinding {
  id: string;
  incidentId: string;
  service: string;
  anomalyDetected: string;
  rootCauseAnalysis: string;
  confidenceScore: number;
  stackTraceSample: string;
  suggestedRemediation: string;
  codeDiffPreview?: {
    file: string;
    before: string;
    after: string;
  };
  diagnosedAt: string;
}

export interface VerificationSuite {
  id: string;
  title: string;
  targetService: string;
  relatedIncidentId: string;
  totalChecks: number;
  passedChecks: number;
  status: 'PASSED' | 'IN_PROGRESS' | 'FAILED';
  verificationType: 'CHAOS_REGRESSION' | 'LOAD_TEST_BASELINE' | 'CANARY_SAFETY' | 'CIRCUIT_BREAKER_CHECK';
  completedAt: string;
  assertions: {
    name: string;
    expected: string;
    actual: string;
    passed: boolean;
  }[];
}

export interface ResilienceMetric {
  title: string;
  value: string;
  changeLabel: string;
  trend: 'up' | 'down' | 'neutral';
  isPositive: boolean;
  badgeText?: string;
  description: string;
}

export interface HistoryEvent {
  id: string;
  timestamp: string;
  stage: WorkflowStage;
  title: string;
  actor: string;
  service: string;
  outcome: 'SUCCESS' | 'WARNING' | 'FAILURE' | 'INFO';
  details: string;
}
