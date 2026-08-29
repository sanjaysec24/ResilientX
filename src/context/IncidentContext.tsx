import React, { createContext, useContext, useState } from 'react';
import {
  Incident,
  SystemHealthSummary,
  ResilienceMetric,
  TopologyNode,
  DistributedTrace,
  TelemetryLog,
  HistoryEvent,
  WorkflowStage
} from '../types';
import {
  ActivityItem,
  MOCK_DATABASE_LATENCY_INCIDENT,
  MOCK_INCIDENT_SYSTEM_HEALTH,
  MOCK_NORMAL_SYSTEM_HEALTH,
  MOCK_INCIDENT_METRICS,
  MOCK_NORMAL_METRICS,
  MOCK_INCIDENT_TOPOLOGY_NODES,
  MOCK_NORMAL_TOPOLOGY_NODES,
  MOCK_INCIDENT_TRACES,
  MOCK_NORMAL_TRACES,
  MOCK_INCIDENT_LOGS,
  MOCK_NORMAL_LOGS,
  MOCK_INCIDENT_RECENT_ACTIVITIES,
  MOCK_NORMAL_ACTIVITIES
} from '../mock/mockData';

export type ReproductionState = 'IDLE' | 'REPRODUCING' | 'INCIDENT_DETECTED';
export type VerificationStatus = 'READY_TO_REPLAY' | 'VERIFYING' | 'VERIFICATION_COMPLETE';
export type VerificationOutcome = 'FIX_VERIFIED' | 'FIX_NOT_VERIFIED';

export interface TimelineMilestone {
  id: string;
  stepNumber: number;
  stage: WorkflowStage;
  title: string;
  actor: string;
  service: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'PENDING';
  timestamp: string;
  details: string;
}

interface IncidentContextType {
  workflowStage: WorkflowStage;
  isIncidentActive: boolean;
  reproductionState: ReproductionState;
  reproductionMessage: string;
  isFixApproved: boolean;
  verificationStatus: VerificationStatus;
  verificationOutcome: VerificationOutcome | null;
  activeIncident: Incident | null;
  systemHealth: SystemHealthSummary;
  metrics: ResilienceMetric[];
  topologyNodes: TopologyNode[];
  traces: DistributedTrace[];
  logs: TelemetryLog[];
  recentActivities: ActivityItem[];
  historyEvents: HistoryEvent[];
  timelineMilestones: TimelineMilestone[];
  injectFailure: (scenarioName: string, params?: { latencyMs?: number; targetService?: string }) => void;
  approveRemediation: (patchSummary?: string) => void;
  replayVerification: (scenarioName?: string) => void;
  revertFailure: () => void;
  resetVerification: () => void;
  resetDemo: () => void;
  toggleIncident: (forceState?: boolean) => void;
}

const IncidentContext = createContext<IncidentContextType | undefined>(undefined);

const INITIAL_TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'mile-01',
    stepNumber: 1,
    stage: 'OBSERVE',
    title: 'Incident detected',
    actor: 'ResilientX Anomaly Detector',
    service: 'postgresql-primary',
    status: 'PENDING',
    timestamp: 'Pending fault injection',
    details: 'Continuous monitoring across 5 topology nodes within healthy SLA limits.'
  },
  {
    id: 'mile-02',
    stepNumber: 2,
    stage: 'REPRODUCE',
    title: 'Failure reproduced',
    actor: 'Developer (Failure Lab)',
    service: 'postgresql-primary',
    status: 'PENDING',
    timestamp: 'Pending reproduction',
    details: 'Inject controlled latency scenario inside isolated sandbox container.'
  },
  {
    id: 'mile-03',
    stepNumber: 3,
    stage: 'DIAGNOSE',
    title: 'Diagnosis generated',
    actor: 'AI Root Cause Synthesis Engine',
    service: 'postgresql-primary',
    status: 'PENDING',
    timestamp: 'Pending analysis',
    details: 'Correlate metrics, logs, traces, and dependency topology path.'
  },
  {
    id: 'mile-04',
    stepNumber: 4,
    stage: 'DIAGNOSE',
    title: 'Remediation recommended',
    actor: 'AI Remediation Generator',
    service: 'postgresql-primary',
    status: 'PENDING',
    timestamp: 'Pending recommendation',
    details: 'Synthesize configuration diff (HikariCP pool sizing + Circuit Breaker).'
  },
  {
    id: 'mile-05',
    stepNumber: 5,
    stage: 'FIX',
    title: 'Developer approved',
    actor: 'Engineer (Platform Control)',
    service: 'postgresql-primary',
    status: 'PENDING',
    timestamp: 'Pending developer review',
    details: 'Engineer explicitly reviews and approves remediation patch for staging.'
  },
  {
    id: 'mile-06',
    stepNumber: 6,
    stage: 'VERIFY',
    title: 'Failure replayed',
    actor: 'Chaos Regression Runner',
    service: 'postgresql-primary',
    status: 'PENDING',
    timestamp: 'Pending replay',
    details: 'Replay exact same 800ms database latency failure against remediated system.'
  },
  {
    id: 'mile-07',
    stepNumber: 7,
    stage: 'VERIFY',
    title: 'Verification completed',
    actor: 'Resilience Verification Suite',
    service: 'postgresql-primary',
    status: 'PENDING',
    timestamp: 'Pending verification',
    details: 'Evaluate Before vs After telemetry metrics across all 4 assertions.'
  },
  {
    id: 'mile-08',
    stepNumber: 8,
    stage: 'VERIFY',
    title: 'Fix verified',
    actor: 'ResilientX Safety Gate',
    service: 'All 5 Topology Nodes',
    status: 'PENDING',
    timestamp: 'Pending gate check',
    details: 'Zero cascading timeouts observed under identical load. Fix verified.'
  }
];

export const IncidentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Demo starts HEALTHY as specified in Phase 7 step 1
  const [workflowStage, setWorkflowStage] = useState<WorkflowStage>('OBSERVE');
  const [isIncidentActive, setIsIncidentActive] = useState<boolean>(false);
  const [reproductionState, setReproductionState] = useState<ReproductionState>('IDLE');
  const [reproductionMessage, setReproductionMessage] = useState<string>('');
  const [isFixApproved, setIsFixApproved] = useState<boolean>(false);
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>('READY_TO_REPLAY');
  const [verificationOutcome, setVerificationOutcome] = useState<VerificationOutcome | null>(null);
  const [historyEvents, setHistoryEvents] = useState<HistoryEvent[]>([
    {
      id: 'HIST-INIT',
      timestamp: '1 min ago',
      stage: 'OBSERVE',
      title: 'Platform Baseline Established: All 5 Nodes Operational',
      actor: 'ResilientX Synthetic Monitor',
      service: 'All Topology Nodes',
      outcome: 'SUCCESS',
      details: 'System started in healthy baseline state. 0 active incidents.'
    }
  ]);
  const [timelineMilestones, setTimelineMilestones] = useState<TimelineMilestone[]>(INITIAL_TIMELINE_MILESTONES);

  // 1. INJECT FAILURE (Failure Lab -> Incident Detected -> AI Diagnosis Ready)
  const injectFailure = (scenarioName: string, params?: { latencyMs?: number; targetService?: string }) => {
    const latency = params?.latencyMs || 800;
    const service = params?.targetService || 'PostgreSQL';

    setWorkflowStage('REPRODUCE');
    setReproductionState('REPRODUCING');
    setIsFixApproved(false);
    setVerificationStatus('READY_TO_REPLAY');
    setVerificationOutcome(null);
    setReproductionMessage(`Injecting controlled database latency (${latency}ms) into ${service}...`);

    setTimelineMilestones((prev) =>
      prev.map((m) => {
        if (m.id === 'mile-02') {
          return { ...m, status: 'IN_PROGRESS', timestamp: 'In progress right now' };
        }
        return m;
      })
    );

    setTimeout(() => {
      setReproductionState('INCIDENT_DETECTED');
      setIsIncidentActive(true);
      setWorkflowStage('DIAGNOSE');
      setReproductionMessage('Controlled failure injected successfully. State transitioned to INCIDENT DETECTED.');

      setTimelineMilestones((prev) =>
        prev.map((m) => {
          if (m.id === 'mile-01') {
            return {
              ...m,
              status: 'COMPLETED',
              timestamp: 'Just now (10s ago)',
              details: 'Database latency threshold breached. High contention on HikariCP pool.'
            };
          }
          if (m.id === 'mile-02') {
            return {
              ...m,
              status: 'COMPLETED',
              timestamp: 'Just now (8s ago)',
              details: `Controlled ${latency}ms latency injected into ${service} inside isolated sandbox.`
            };
          }
          if (m.id === 'mile-03') {
            return {
              ...m,
              status: 'COMPLETED',
              timestamp: 'Just now (5s ago)',
              details: 'Probable Root Cause: Database latency causing connection pressure & Payment timeouts.'
            };
          }
          if (m.id === 'mile-04') {
            return {
              ...m,
              status: 'COMPLETED',
              timestamp: 'Just now (2s ago)',
              details: 'Recommended remediation diff generated: HikariCP maxPool: 35 & Resilience4j circuit breaker.'
            };
          }
          return m;
        })
      );

      const newEvents: HistoryEvent[] = [
        {
          id: `HIST-${Date.now().toString().slice(-4)}a`,
          timestamp: 'Just now',
          stage: 'DIAGNOSE',
          title: 'Remediation recommended: HikariCP Pool Optimization & Circuit Breaker Diff',
          actor: 'AI Remediation Generator',
          service: 'postgresql-primary',
          outcome: 'INFO',
          details: 'Synthesized YAML configuration patch with 35 pool connections and 2500ms fail-fast timeout.'
        },
        {
          id: `HIST-${Date.now().toString().slice(-4)}b`,
          timestamp: 'Just now',
          stage: 'DIAGNOSE',
          title: 'Diagnosis generated: Connection Pool Starvation on Primary Database',
          actor: 'AI Root Cause Synthesis',
          service: 'postgresql-primary',
          outcome: 'WARNING',
          details: 'Correlated 4 evidence points linking DB pool starvation to downstream Payment 504 timeouts.'
        },
        {
          id: `HIST-${Date.now().toString().slice(-4)}c`,
          timestamp: 'Just now',
          stage: 'REPRODUCE',
          title: `Failure reproduced: Controlled ${scenarioName} (${latency}ms) in Isolated Sandbox`,
          actor: 'Developer (Failure Lab Console)',
          service: 'postgresql-primary',
          outcome: 'WARNING',
          details: `Controlled ${latency}ms latency injected into ${service} inside isolated sandbox.`
        },
        {
          id: `HIST-${Date.now().toString().slice(-4)}d`,
          timestamp: 'Just now',
          stage: 'OBSERVE',
          title: 'Incident detected: Database Latency Tripped SLA Threshold',
          actor: 'ResilientX Anomaly Detector',
          service: 'postgresql-primary',
          outcome: 'FAILURE',
          details: 'P99 query latency surged to 1,850ms with 4.80% cascading HTTP 504 errors.'
        }
      ];

      setHistoryEvents((prev) => [...newEvents, ...prev]);
    }, 2200);
  };

  // 2. APPROVE REMEDIATION (Diagnosis -> Fix Approved -> Ready for Verification)
  const approveRemediation = (patchSummary?: string) => {
    setIsFixApproved(true);
    setWorkflowStage('FIX');
    setVerificationStatus('READY_TO_REPLAY');
    setVerificationOutcome(null);

    setTimelineMilestones((prev) =>
      prev.map((m) => {
        if (m.id === 'mile-05') {
          return {
            ...m,
            status: 'COMPLETED',
            timestamp: 'Just now',
            details: patchSummary || 'Developer approved HikariCP pool reconfiguration (maxPool: 35) and Bulkhead isolation.'
          };
        }
        return m;
      })
    );

    const newEvent: HistoryEvent = {
      id: `HIST-${Date.now().toString().slice(-4)}`,
      timestamp: 'Just now',
      stage: 'FIX',
      title: 'Developer approved: Database Connection Pool & Circuit Breaker Remediation',
      actor: 'Developer (AI Diagnosis Console)',
      service: 'postgresql-primary',
      outcome: 'SUCCESS',
      details: patchSummary || 'Developer reviewed and approved remediation patch. Staged for automated sandbox replay.'
    };

    setHistoryEvents((prev) => [newEvent, ...prev]);
  };

  // 3. REPLAY VERIFICATION (Verification -> Verifying -> Verification Complete -> Fix Verified)
  const replayVerification = (_scenarioName?: string) => {
    setWorkflowStage('VERIFY');
    setVerificationStatus('VERIFYING');
    setReproductionMessage('Replaying the same database latency scenario...');

    setTimelineMilestones((prev) =>
      prev.map((m) => {
        if (m.id === 'mile-06') {
          return { ...m, status: 'IN_PROGRESS', timestamp: 'Replaying now' };
        }
        return m;
      })
    );

    setTimeout(() => {
      setVerificationStatus('VERIFICATION_COMPLETE');
      setVerificationOutcome('FIX_VERIFIED');
      setIsIncidentActive(false); // System successfully tolerates failure under the remediation

      setTimelineMilestones((prev) =>
        prev.map((m) => {
          if (m.id === 'mile-06') {
            return {
              ...m,
              status: 'COMPLETED',
              timestamp: 'Just now (4s ago)',
              details: 'Identical 800ms database latency scenario replayed in sandbox.'
            };
          }
          if (m.id === 'mile-07') {
            return {
              ...m,
              status: 'COMPLETED',
              timestamp: 'Just now (2s ago)',
              details: 'All 4 reliability assertions passed. Request latency 42.5ms, 0.00% error rate.'
            };
          }
          if (m.id === 'mile-08') {
            return {
              ...m,
              status: 'COMPLETED',
              timestamp: 'Just now',
              details: 'Zero cascading timeouts under load. System resilience verified for production.'
            };
          }
          return m;
        })
      );

      const newEvents: HistoryEvent[] = [
        {
          id: `HIST-${Date.now().toString().slice(-4)}x`,
          timestamp: 'Just now',
          stage: 'VERIFY',
          title: 'Fix verified: Zero Cascading Timeouts Detected under Identical Failure Load',
          actor: 'ResilientX Verification Gate',
          service: 'All 5 Topology Nodes',
          outcome: 'SUCCESS',
          details: 'System successfully absorbed 800ms database latency with zero downstream errors. Fix verified.'
        },
        {
          id: `HIST-${Date.now().toString().slice(-4)}y`,
          timestamp: 'Just now',
          stage: 'VERIFY',
          title: 'Verification completed: All 4 Reliability Assertions Passed',
          actor: 'Resilience Verification Suite',
          service: 'postgresql-primary',
          outcome: 'SUCCESS',
          details: 'P99 latency: 42.5ms (PASS), Error rate: 0.00% (PASS), Pool utilization: 34% (PASS), Recovery: 1.4s (PASS).'
        },
        {
          id: `HIST-${Date.now().toString().slice(-4)}z`,
          timestamp: 'Just now',
          stage: 'VERIFY',
          title: 'Failure replayed: Identical 800ms Database Latency Scenario Replayed in Sandbox',
          actor: 'Chaos Regression Runner',
          service: 'postgresql-primary',
          outcome: 'INFO',
          details: 'Executed identical controlled fault injection against remediated sandbox environment.'
        }
      ];

      setHistoryEvents((prev) => [...newEvents, ...prev]);
    }, 2400);
  };

  const revertFailure = () => {
    resetDemo();
  };

  const resetVerification = () => {
    setVerificationStatus('READY_TO_REPLAY');
    setVerificationOutcome(null);
  };

  // 4. RESET DEMO TO HEALTHY BASELINE
  const resetDemo = () => {
    setWorkflowStage('OBSERVE');
    setIsIncidentActive(false);
    setReproductionState('IDLE');
    setReproductionMessage('');
    setIsFixApproved(false);
    setVerificationStatus('READY_TO_REPLAY');
    setVerificationOutcome(null);
    setTimelineMilestones(INITIAL_TIMELINE_MILESTONES);
    setHistoryEvents([
      {
        id: `HIST-RESET-${Date.now().toString().slice(-4)}`,
        timestamp: 'Just now',
        stage: 'OBSERVE',
        title: 'Demo Environment Reset to Healthy Baseline',
        actor: 'Developer (Demo Controller)',
        service: 'All Topology Nodes',
        outcome: 'SUCCESS',
        details: 'All failure injections and staged patches cleared. Ready for fresh end-to-end demonstration.'
      }
    ]);
  };

  const toggleIncident = (forceState?: boolean) => {
    const nextState = forceState !== undefined ? forceState : !isIncidentActive;
    setIsIncidentActive(nextState);
    setReproductionState(nextState ? 'INCIDENT_DETECTED' : 'IDLE');
    setWorkflowStage(nextState ? 'DIAGNOSE' : 'OBSERVE');
    if (!nextState) {
      setIsFixApproved(false);
      setVerificationStatus('READY_TO_REPLAY');
      setVerificationOutcome(null);
    }
  };

  const activeIncident: Incident | null = isIncidentActive
    ? {
        ...MOCK_DATABASE_LATENCY_INCIDENT,
        status: isFixApproved ? 'FIX APPROVED' : MOCK_DATABASE_LATENCY_INCIDENT.status,
        stage: (isFixApproved ? 'FIX' : 'DIAGNOSE') as WorkflowStage
      }
    : null;

  const systemHealth = isIncidentActive ? MOCK_INCIDENT_SYSTEM_HEALTH : MOCK_NORMAL_SYSTEM_HEALTH;
  const metrics = isIncidentActive ? MOCK_INCIDENT_METRICS : MOCK_NORMAL_METRICS;
  const topologyNodes = isIncidentActive ? MOCK_INCIDENT_TOPOLOGY_NODES : MOCK_NORMAL_TOPOLOGY_NODES;
  const traces = isIncidentActive ? MOCK_INCIDENT_TRACES : MOCK_NORMAL_TRACES;
  const logs = isIncidentActive ? MOCK_INCIDENT_LOGS : MOCK_NORMAL_LOGS;
  const recentActivities = isIncidentActive ? MOCK_INCIDENT_RECENT_ACTIVITIES : MOCK_NORMAL_ACTIVITIES;

  return (
    <IncidentContext.Provider
      value={{
        workflowStage,
        isIncidentActive,
        reproductionState,
        reproductionMessage,
        isFixApproved,
        verificationStatus,
        verificationOutcome,
        activeIncident,
        systemHealth,
        metrics,
        topologyNodes,
        traces,
        logs,
        recentActivities,
        historyEvents,
        timelineMilestones,
        injectFailure,
        approveRemediation,
        replayVerification,
        revertFailure,
        resetVerification,
        resetDemo,
        toggleIncident
      }}
    >
      {children}
    </IncidentContext.Provider>
  );
};

export const useIncident = (): IncidentContextType => {
  const context = useContext(IncidentContext);
  if (!context) {
    throw new Error('useIncident must be used within an IncidentProvider');
  }
  return context;
};
