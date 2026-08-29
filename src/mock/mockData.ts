import {
  ServiceHealth,
  Incident,
  ChaosExperiment,
  DiagnosisFinding,
  VerificationSuite,
  ResilienceMetric,
  HistoryEvent,
  TopologyNode,
  DistributedTrace,
  TelemetryLog,
  SystemHealthSummary
} from '../types';

export interface ActivityItem {
  id: string;
  timestamp: string;
  title: string;
  service: string;
  actor: string;
  type: string;
  badge: string;
  badgeColor: 'green' | 'red' | 'yellow' | 'blue' | 'purple';
  details: string;
}

export const MOCK_ENVIRONMENT = {
  name: 'SANDBOX',
  region: 'us-central1-gcp',
  cluster: 'resilientx-k8s-sandbox-01',
  resilienceEngineVersion: 'v2.4.0-preview',
  systemStatus: 'OPERATIONAL' as const
};

// ==========================================
// PHASE 3: DATABASE LATENCY ACTIVE INCIDENT
// ==========================================
export const MOCK_DATABASE_LATENCY_INCIDENT: Incident = {
  id: 'INC-5021',
  title: 'Database Latency',
  severity: 'HIGH',
  status: 'INCIDENT DETECTED',
  service: 'PostgreSQL',
  affectedServices: ['Payment Service', 'Order Service'],
  signals: [
    'Database latency increased',
    'Payment latency increased',
    'Timeout errors detected'
  ],
  stage: 'DIAGNOSE',
  createdAt: 'Just now (2 mins ago)',
  duration: '2m 18s',
  rootCauseCategory: 'Connection Pool Exhaustion / Read Lock Contention',
  summary: 'PostgreSQL primary replica connection pool exhaustion under load causing cascading 504 timeouts across Payment and Order services.',
  telemetryAnomaly: 'P99 query latency spiked to 1,850ms (normal baseline: 3.8ms). Active HikariCP connection leases 20/20 saturated.',
  evidenceSummary: {
    metrics: 'Database latency increased from 3.8ms to 1,850ms. Pool idle connections dropped to 0/20 with 4.8% 5xx error rate.',
    logs: 'Database timeout detected: java.sql.SQLTransientConnectionException: Connection is not available, request timed out after 30005ms.',
    traces: 'Order → Payment → PostgreSQL: 1,850ms blocked inside PostgreSQL transaction lease span causing upstream 504 cascade.',
    topology: 'PostgreSQL is on the critical dependency path. Upstream Payment and Order services entered DEGRADED state.'
  }
};

// ==========================================
// NORMAL OPERATIONAL TELEMETRY STATE
// ==========================================
export const MOCK_NORMAL_SYSTEM_HEALTH: SystemHealthSummary = {
  status: 'HEALTHY',
  statusLabel: 'All Systems Operational',
  uptime: '99.98%',
  totalComponents: 5,
  healthyComponents: 5,
  lastEvaluated: '12s ago',
  message: 'All 5 core topology nodes responding within SLA limits.'
};

export const MOCK_NORMAL_METRICS: ResilienceMetric[] = [
  {
    title: 'API Latency',
    value: '28.4ms',
    changeLabel: 'P99: 42ms | SLA: 120ms',
    trend: 'down',
    isPositive: true,
    badgeText: 'P95 Healthy',
    description: 'Ingress edge gateway round-trip latency'
  },
  {
    title: 'Error Rate',
    value: '0.02%',
    changeLabel: '-0.03% vs 1h baseline',
    trend: 'down',
    isPositive: true,
    badgeText: '5xx Rate',
    description: 'Ratio of failed HTTP/gRPC requests'
  },
  {
    title: 'Database Latency',
    value: '3.8ms',
    changeLabel: 'Read: 2.1ms | Write: 4.6ms',
    trend: 'neutral',
    isPositive: true,
    badgeText: 'Pool Normal',
    description: 'PostgreSQL primary query execution time'
  },
  {
    title: 'Requests',
    value: '1,480 req/s',
    changeLabel: '+140 req/s vs avg load',
    trend: 'up',
    isPositive: true,
    badgeText: 'Live Throughput',
    description: 'Total incoming requests across gateway'
  }
];

export const MOCK_NORMAL_TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'node-user',
    name: 'USER',
    type: 'client',
    status: 'HEALTHY',
    protocol: 'HTTPS / TLS 1.3',
    latency: '34ms',
    rpm: '1,480 req/s',
    errorRate: '0.00%',
    host: 'edge-clients.global',
    version: 'Web / Mobile SDK',
    details: 'Global client edge traffic originating from browsers and mobile clients.'
  },
  {
    id: 'node-gateway',
    name: 'API GATEWAY',
    type: 'gateway',
    status: 'HEALTHY',
    protocol: 'Envoy / HTTP 2',
    latency: '6.2ms',
    rpm: '1,480 req/s',
    errorRate: '0.01%',
    host: 'ingress-gateway.sandbox.svc',
    version: 'Envoy v1.31.0',
    details: 'Ingress reverse proxy performing authentication, rate limiting, and route dispatching.'
  },
  {
    id: 'node-order',
    name: 'ORDER SERVICE',
    type: 'service',
    status: 'HEALTHY',
    protocol: 'gRPC / HTTP',
    latency: '14.5ms',
    rpm: '1,480 req/s',
    errorRate: '0.02%',
    host: 'order-service.default.svc:8080',
    version: 'v2.8.4',
    details: 'Core business service managing checkout lifecycle, cart validation, and order orchestration.'
  },
  {
    id: 'node-payment',
    name: 'PAYMENT SERVICE',
    type: 'service',
    status: 'HEALTHY',
    protocol: 'gRPC / TLS',
    latency: '18.2ms',
    rpm: '1,120 req/s',
    errorRate: '0.01%',
    host: 'payment-service.default.svc:9090',
    version: 'v3.1.2',
    details: 'Transaction processing and payment tokenization service with circuit-breaker protection.'
  },
  {
    id: 'node-postgres',
    name: 'POSTGRESQL',
    type: 'database',
    status: 'HEALTHY',
    protocol: 'pgwire / TCP',
    latency: '3.8ms',
    rpm: '2,960 qps',
    errorRate: '0.00%',
    host: 'postgres-primary.data.svc:5432',
    version: 'PostgreSQL 16.4',
    details: 'Primary relational datastore for orders, idempotency keys, and transaction logs.',
    isCriticalDependency: true
  }
];

export const MOCK_NORMAL_TRACES: DistributedTrace[] = [
  {
    traceId: 'tr-9f4a1c8d20e7b',
    rootService: 'API GATEWAY',
    endpoint: 'POST /api/v1/checkout/orders',
    totalDurationMs: 28.4,
    timestamp: 'Just now (1.4s ago)',
    spans: [
      {
        id: 'span-01',
        serviceName: 'API GATEWAY',
        operationName: 'ingress.http.handle_request',
        startTimeOffsetMs: 0,
        durationMs: 28.4,
        statusCode: 'OK',
        protocol: 'HTTP/2',
        tags: { 'http.status_code': '201', 'http.method': 'POST', 'client.ip': '198.51.100.44' }
      },
      {
        id: 'span-02',
        serviceName: 'ORDER SERVICE',
        operationName: 'order.service.checkout_order',
        startTimeOffsetMs: 2.1,
        durationMs: 24.8,
        statusCode: 'OK',
        protocol: 'gRPC',
        tags: { 'order.id': 'ord-88912', 'customer.tier': 'standard', 'cart.items': '3' }
      },
      {
        id: 'span-03',
        serviceName: 'PAYMENT SERVICE',
        operationName: 'payment.service.authorize_payment',
        startTimeOffsetMs: 7.4,
        durationMs: 14.2,
        statusCode: 'OK',
        protocol: 'gRPC',
        tags: { 'payment.provider': 'stripe-mock', 'currency': 'USD', 'amount_cents': '4999' }
      },
      {
        id: 'span-04',
        serviceName: 'POSTGRESQL',
        operationName: 'db.query: INSERT INTO orders',
        startTimeOffsetMs: 22.2,
        durationMs: 3.8,
        statusCode: 'OK',
        protocol: 'pgwire',
        tags: { 'db.statement': 'INSERT INTO orders (id, status, total) VALUES ($1, $2, $3)', 'db.rows': '1' }
      },
      {
        id: 'span-05',
        serviceName: 'POSTGRESQL',
        operationName: 'db.query: COMMIT TRANSACTION',
        startTimeOffsetMs: 26.1,
        durationMs: 1.2,
        statusCode: 'OK',
        protocol: 'pgwire',
        tags: { 'db.statement': 'COMMIT', 'db.pool_idle': '18/20' }
      }
    ]
  }
];

export const MOCK_NORMAL_LOGS: TelemetryLog[] = [
  {
    id: 'log-101',
    timestamp: '14:02:44.112',
    level: 'INFO',
    service: 'API GATEWAY',
    traceId: 'tr-9f4a1c8d20e7b',
    message: 'HTTP 201 POST /api/v1/checkout/orders completed in 28.4ms with zero downstream retries.',
    metadata: { status: 201, bytes: 482, clientIp: '198.51.100.44' }
  },
  {
    id: 'log-102',
    timestamp: '14:02:44.098',
    level: 'INFO',
    service: 'ORDER SERVICE',
    traceId: 'tr-9f4a1c8d20e7b',
    message: 'Order #ord-88912 persisted to PostgreSQL primary replica. Inventory reservation held.',
    metadata: { orderId: 'ord-88912', itemsCount: 3 }
  },
  {
    id: 'log-103',
    timestamp: '14:02:44.085',
    level: 'INFO',
    service: 'PAYMENT SERVICE',
    traceId: 'tr-9f4a1c8d20e7b',
    message: 'Payment intent #pi_92810 authorized successfully. Gateway response time 14.2ms.',
    metadata: { provider: 'stripe-mock', amount: 4999 }
  },
  {
    id: 'log-104',
    timestamp: '14:02:43.950',
    level: 'DEBUG',
    service: 'POSTGRESQL',
    traceId: 'tr-9f4a1c8d20e7b',
    message: 'HikariCP connection pool acquisition completed in 0.8ms. Active pool leases: 2/20.',
    metadata: { pool: 'orders_primary', idleConns: 18 }
  }
];

export const MOCK_NORMAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-01',
    timestamp: '1 min ago',
    title: 'Synthetic Resilience Health Probe Completed',
    service: 'All 5 Topology Nodes',
    actor: 'ResilientX Synthetic Monitor',
    type: 'PROBE_SUCCESS',
    badge: 'HEALTHY',
    badgeColor: 'green',
    details: 'Round-trip probe traversed User → Gateway → Order → Payment → PostgreSQL with 28.4ms P95 latency.'
  },
  {
    id: 'act-02',
    timestamp: '8 mins ago',
    title: 'Circuit Breakers Evaluated across Microservices',
    service: 'payment-service & order-service',
    actor: 'Resilience Circuit Monitor',
    type: 'CIRCUIT_CHECK',
    badge: 'CLOSED (NORMAL)',
    badgeColor: 'green',
    details: 'Zero half-open transitions triggered. All error quotas within normal SLA tolerance.'
  }
];

// ==========================================
// INCIDENT TELEMETRY STATE (DATABASE LATENCY)
// ==========================================
export const MOCK_INCIDENT_SYSTEM_HEALTH: SystemHealthSummary = {
  status: 'CRITICAL',
  statusLabel: 'INCIDENT DETECTED: Database Latency',
  uptime: '98.40%',
  totalComponents: 5,
  healthyComponents: 2,
  lastEvaluated: 'Just now (Real-time probe)',
  message: 'High connection pool contention on PostgreSQL causing downstream timeouts on Payment Service and Order Service.'
};

export const MOCK_INCIDENT_METRICS: ResilienceMetric[] = [
  {
    title: 'API Latency',
    value: '480ms',
    changeLabel: '+451ms latency spike (SLA Breached)',
    trend: 'up',
    isPositive: false,
    badgeText: 'P99 Spike: 1850ms',
    description: 'Ingress edge gateway round-trip latency'
  },
  {
    title: 'Error Rate',
    value: '4.80%',
    changeLabel: '+4.78% HTTP 504 Timeout Surge',
    trend: 'up',
    isPositive: false,
    badgeText: 'Critical Error',
    description: 'Ratio of failed HTTP/gRPC requests'
  },
  {
    title: 'Database Latency',
    value: '1,850ms',
    changeLabel: 'Read: 1,420ms | Write: 2,280ms',
    trend: 'up',
    isPositive: false,
    badgeText: 'Pool Exhaustion',
    description: 'PostgreSQL primary query execution time'
  },
  {
    title: 'Requests',
    value: '1,120 req/s',
    changeLabel: '-360 req/s dropped client connections',
    trend: 'down',
    isPositive: false,
    badgeText: 'Degraded Load',
    description: 'Total incoming requests across gateway'
  }
];

export const MOCK_INCIDENT_TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'node-user',
    name: 'USER',
    type: 'client',
    status: 'DEGRADED',
    protocol: 'HTTPS / TLS 1.3',
    latency: '480ms',
    rpm: '1,120 req/s',
    errorRate: '4.80%',
    host: 'edge-clients.global',
    version: 'Web / Mobile SDK',
    details: 'End-users experiencing checkout timeouts and elevated latency.'
  },
  {
    id: 'node-gateway',
    name: 'API GATEWAY',
    type: 'gateway',
    status: 'DEGRADED',
    protocol: 'Envoy / HTTP 2',
    latency: '480ms',
    rpm: '1,120 req/s',
    errorRate: '4.80%',
    host: 'ingress-gateway.sandbox.svc',
    version: 'Envoy v1.31.0',
    details: 'Ingress proxy returning HTTP 504 Gateway Timeout for order creation endpoints.'
  },
  {
    id: 'node-order',
    name: 'ORDER SERVICE',
    type: 'service',
    status: 'DEGRADED',
    protocol: 'gRPC / HTTP',
    latency: '450ms',
    rpm: '1,120 req/s',
    errorRate: '4.80%',
    host: 'order-service.default.svc:8080',
    version: 'v2.8.4',
    details: 'Awaiting gRPC responses from Payment Service. Thread buffer allocation saturated.'
  },
  {
    id: 'node-payment',
    name: 'PAYMENT SERVICE',
    type: 'service',
    status: 'DEGRADED',
    protocol: 'gRPC / TLS',
    latency: '1,420ms',
    rpm: '980 req/s',
    errorRate: '6.20%',
    host: 'payment-service.default.svc:9090',
    version: 'v3.1.2',
    details: 'Stalled acquiring database connection pool leases from PostgreSQL. Circuit breaker half-open.'
  },
  {
    id: 'node-postgres',
    name: 'POSTGRESQL',
    type: 'database',
    status: 'CRITICAL',
    protocol: 'pgwire / TCP',
    latency: '1,850ms',
    rpm: '1,420 qps',
    errorRate: '12.40%',
    host: 'postgres-primary.data.svc:5432',
    version: 'PostgreSQL 16.4',
    details: 'CRITICAL: HikariCP connection pool starved (20/20 conns). 30,000ms timeout threshold tripped.',
    isCriticalDependency: true
  }
];

// ==========================================
// INCIDENT EVIDENCE DATASETS
// ==========================================
export const MOCK_INCIDENT_TRACES: DistributedTrace[] = [
  {
    traceId: 'tr-err-9f4a1c-timeout',
    rootService: 'API GATEWAY',
    endpoint: 'POST /api/v1/checkout/orders',
    totalDurationMs: 1850.0,
    timestamp: 'Active right now (22s ago)',
    hasError: true,
    spans: [
      {
        id: 'span-inc-01',
        serviceName: 'API GATEWAY',
        operationName: 'ingress.http.handle_request',
        startTimeOffsetMs: 0,
        durationMs: 1850.0,
        statusCode: 'ERROR',
        protocol: 'HTTP/2',
        tags: { 'http.status_code': '504', 'error': 'Gateway Timeout', 'downstream': 'order-service' }
      },
      {
        id: 'span-inc-02',
        serviceName: 'ORDER SERVICE',
        operationName: 'order.service.checkout_order',
        startTimeOffsetMs: 2.1,
        durationMs: 1845.0,
        statusCode: 'ERROR',
        protocol: 'gRPC',
        tags: { 'error': 'DEADLINE_EXCEEDED', 'order.id': 'ord-99402', 'target': 'payment-service' }
      },
      {
        id: 'span-inc-03',
        serviceName: 'PAYMENT SERVICE',
        operationName: 'payment.service.authorize_payment',
        startTimeOffsetMs: 7.4,
        durationMs: 1820.0,
        statusCode: 'ERROR',
        protocol: 'gRPC',
        tags: { 'error': 'Database timeout', 'db.pool': 'HikariPool-1', 'pending_leases': '42' }
      },
      {
        id: 'span-inc-04',
        serviceName: 'POSTGRESQL',
        operationName: 'db.query: INSERT INTO orders (BLOCKED)',
        startTimeOffsetMs: 22.2,
        durationMs: 1810.0,
        statusCode: 'ERROR',
        protocol: 'pgwire',
        tags: {
          'db.statement': 'INSERT INTO orders ...',
          'db.error': 'SQLTransientConnectionException: Connection is not available, request timed out after 30005ms',
          'db.pool_idle': '0/20 (SATURATED)'
        }
      }
    ]
  },
  {
    traceId: 'tr-err-7b2e9d-cascade',
    rootService: 'API GATEWAY',
    endpoint: 'POST /api/v1/checkout/orders',
    totalDurationMs: 1620.0,
    timestamp: '1 min ago',
    hasError: true,
    spans: [
      {
        id: 'span-inc-11',
        serviceName: 'API GATEWAY',
        operationName: 'ingress.http.handle_request',
        startTimeOffsetMs: 0,
        durationMs: 1620.0,
        statusCode: 'ERROR',
        protocol: 'HTTP/2',
        tags: { 'http.status_code': '504' }
      },
      {
        id: 'span-inc-12',
        serviceName: 'ORDER SERVICE',
        operationName: 'order.service.checkout_order',
        startTimeOffsetMs: 1.5,
        durationMs: 1615.0,
        statusCode: 'ERROR',
        protocol: 'gRPC',
        tags: { 'error': 'DEADLINE_EXCEEDED' }
      },
      {
        id: 'span-inc-13',
        serviceName: 'PAYMENT SERVICE',
        operationName: 'payment.service.authorize_payment',
        startTimeOffsetMs: 6.0,
        durationMs: 1600.0,
        statusCode: 'ERROR',
        protocol: 'gRPC',
        tags: { 'error': 'Connection acquisition timed out' }
      },
      {
        id: 'span-inc-14',
        serviceName: 'POSTGRESQL',
        operationName: 'db.query: BEGIN TRANSACTION',
        startTimeOffsetMs: 18.0,
        durationMs: 1590.0,
        statusCode: 'ERROR',
        protocol: 'pgwire',
        tags: { 'db.error': 'Connection pool exhausted' }
      }
    ]
  }
];

export const MOCK_INCIDENT_LOGS: TelemetryLog[] = [
  {
    id: 'inc-log-01',
    timestamp: '14:06:12.450',
    level: 'ERROR',
    service: 'POSTGRESQL',
    traceId: 'tr-err-9f4a1c-timeout',
    message: 'com.zaxxer.hikari.pool.HikariPool: Connection is not available, request timed out after 30005ms (active=20, idle=0, waiting=48).',
    metadata: { exception: 'SQLTransientConnectionException', activePool: 20, maxPool: 20, waitingThreads: 48 }
  },
  {
    id: 'inc-log-02',
    timestamp: '14:06:12.462',
    level: 'ERROR',
    service: 'PAYMENT SERVICE',
    traceId: 'tr-err-9f4a1c-timeout',
    message: 'Database timeout detected on write transaction. Upstream request #req-9014 timed out after 1820ms.',
    metadata: { service: 'payment-service', timeoutMs: 1820, target: 'postgresql-primary' }
  },
  {
    id: 'inc-log-03',
    timestamp: '14:06:12.470',
    level: 'ERROR',
    service: 'ORDER SERVICE',
    traceId: 'tr-err-9f4a1c-timeout',
    message: 'gRPC call to payment-service failed with status DEADLINE_EXCEEDED. Order creation aborted.',
    metadata: { service: 'order-service', grpcStatus: 'DEADLINE_EXCEEDED' }
  },
  {
    id: 'inc-log-04',
    timestamp: '14:06:12.485',
    level: 'ERROR',
    service: 'API GATEWAY',
    traceId: 'tr-err-9f4a1c-timeout',
    message: 'HTTP 504 Gateway Timeout returned for POST /api/v1/checkout/orders. Ingress latency SLA violated.',
    metadata: { status: 504, clientIp: '198.51.100.44', responseTimeMs: 1850 }
  },
  {
    id: 'inc-log-05',
    timestamp: '14:06:05.110',
    level: 'WARN',
    service: 'PAYMENT SERVICE',
    message: 'Circuit breaker payment_db_limiter transition to HALF-OPEN due to consecutive database timeout errors.',
    metadata: { circuitBreaker: 'payment_db_limiter', state: 'HALF-OPEN' }
  }
];

export const MOCK_INCIDENT_RECENT_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-inc-01',
    timestamp: '2 mins ago',
    title: 'INCIDENT DETECTED: Database Latency',
    service: 'PostgreSQL & Payment Service',
    actor: 'ResilientX Anomaly Detector',
    type: 'INCIDENT_TRIGGER',
    badge: 'CRITICAL',
    badgeColor: 'red',
    details: 'Database latency exceeded 1,850ms threshold. Payment Service and Order Service reporting cascading HTTP 504 timeouts.'
  },
  {
    id: 'act-inc-02',
    timestamp: '3 mins ago',
    title: 'HikariCP Connection Pool Exhaustion Detected',
    service: 'postgresql-primary',
    actor: 'Database Sentinel',
    type: 'POOL_SATURATION',
    badge: '20/20 SATURATED',
    badgeColor: 'yellow',
    details: '0 idle connections available. 48 worker threads waiting on database pool acquisition.'
  },
  {
    id: 'act-inc-03',
    timestamp: '4 mins ago',
    title: 'Telemetry Anomaly Threshold Tripped',
    service: 'payment-service',
    actor: 'Telemetry Stream Analyzer',
    type: 'ANOMALY_ALARM',
    badge: '504 TIMEOUT',
    badgeColor: 'red',
    details: 'P99 latency surged from 18.2ms baseline to 1,420ms with 6.20% error rate.'
  }
];

// Fallback legacy lists for other pages
export const MOCK_SERVICES: ServiceHealth[] = [
  {
    id: 'svc-gateway',
    name: 'api-gateway',
    category: 'Ingress & Routing',
    status: 'DEGRADED',
    uptime: '99.20%',
    latencyP99: '480ms',
    errorRate: '4.80%',
    activeIncidentsCount: 1,
    lastChecked: '4s ago'
  },
  {
    id: 'svc-order',
    name: 'order-service',
    category: 'Core Service',
    status: 'DEGRADED',
    uptime: '99.10%',
    latencyP99: '450ms',
    errorRate: '4.80%',
    activeIncidentsCount: 1,
    lastChecked: '2s ago'
  },
  {
    id: 'svc-payment',
    name: 'payment-service',
    category: 'Transaction Processing',
    status: 'DEGRADED',
    uptime: '98.80%',
    latencyP99: '1420ms',
    errorRate: '6.20%',
    activeIncidentsCount: 1,
    lastChecked: '6s ago'
  },
  {
    id: 'svc-postgres',
    name: 'postgresql-primary',
    category: 'Database Layer',
    status: 'CRITICAL',
    uptime: '98.40%',
    latencyP99: '1850ms',
    errorRate: '12.40%',
    activeIncidentsCount: 1,
    lastChecked: '1s ago'
  }
];

export const MOCK_INCIDENTS: Incident[] = [
  MOCK_DATABASE_LATENCY_INCIDENT,
  {
    id: 'INC-4088',
    title: 'Cascading HTTP 504 on Third-Party Payment Webhook Retry Storm',
    severity: 'MEDIUM',
    status: 'REPRODUCED',
    service: 'payment-service',
    affectedServices: ['Payment Service'],
    signals: ['Webhook retry burst', '504 Gateway Timeout'],
    stage: 'REPRODUCE',
    createdAt: '1 hour ago',
    duration: '42m 10s',
    rootCauseCategory: 'Missing Exponential Backoff & Jitter',
    summary: 'Synchronous webhook retry storm overwhelmed ingress pod replica buffers.',
    telemetryAnomaly: 'HTTP 504 rate increased to 18.2% across 3 worker nodes'
  },
  {
    id: 'INC-4074',
    title: 'gRPC Deadlock during Pod Rolling Restart under Steady Traffic',
    severity: 'LOW',
    status: 'VERIFIED',
    service: 'order-service',
    affectedServices: ['Order Service'],
    signals: ['gRPC Channel Reset', 'Connection UNAVAILABLE'],
    stage: 'VERIFY',
    createdAt: '4 hours ago',
    duration: '1h 15m',
    rootCauseCategory: 'Graceful Termination Hook Missing',
    summary: 'Active in-flight gRPC streams dropped abruptly during SIGTERM signal propagation.',
    telemetryAnomaly: 'Channel reset error code 14 (UNAVAILABLE) on 3.4% of checkout requests'
  }
];

export const MOCK_EXPERIMENTS: ChaosExperiment[] = [
  {
    id: 'EXP-101',
    name: 'Simulate Upstream Payment Gateway 1200ms Latency',
    type: 'NETWORK_LATENCY',
    targetService: 'payment-service',
    status: 'COMPLETED',
    intensity: '+1200ms Jitter: ±200ms',
    durationSeconds: 120,
    hypothesis: 'Circuit breaker trips to fallback mode within 3 consecutive timeouts without dropping checkout requests.',
    safetyRollbackGuaranteed: true,
    lastRunTime: '1 hour ago',
    resultSummary: 'Circuit breaker entered HALF-OPEN state as anticipated.'
  },
  {
    id: 'EXP-102',
    name: 'Abrupt Primary Redis Node Termination',
    type: 'POD_TERMINATION',
    targetService: 'postgresql-primary',
    status: 'COMPLETED',
    intensity: 'SIGKILL to Leader Pod',
    durationSeconds: 60,
    hypothesis: 'Read replicas promote replica within 4.5 seconds with zero corrupted write buffers.',
    safetyRollbackGuaranteed: true,
    lastRunTime: '2 hours ago',
    resultSummary: 'Failover completed in 3.8s. Replica elected successfully.'
  }
];

export const MOCK_DIAGNOSIS_FINDINGS: DiagnosisFinding[] = [
  {
    id: 'DIAG-801',
    incidentId: 'INC-5021',
    service: 'postgresql-primary',
    anomalyDetected: 'Database Latency & Connection Pool Starvation',
    rootCauseAnalysis: 'PostgreSQL primary connection pool (HikariCP) is configured with `maximumPoolSize: 20` and `connectionTimeout: 30000ms`. When high-latency database queries locked connections, subsequent payment authorization queries blocked on the connection pool, causing upstream gRPC timeouts on Order Service and HTTP 504 errors on API Gateway.',
    confidenceScore: 98,
    stackTraceSample: `com.zaxxer.hikari.pool.HikariPool.getConnection(HikariPool.java:182)
    at com.resilientx.payment.repo.TransactionRepository.save(TransactionRepository.java:94)
    at com.resilientx.payment.service.PaymentService.authorizePayment(PaymentService.java:41)
    at com.resilientx.payment.grpc.PaymentGrpcServer.authorize(PaymentGrpcServer.java:28)
    -- Caused by: java.sql.SQLTransientConnectionException: Connection is not available, request timed out after 30005ms (active=20, idle=0, waiting=48)`,
    suggestedRemediation: '1. Increase HikariCP maximumPoolSize to 35 and reduce connectionTimeout to 2500ms (fail-fast).\n2. Implement Bulkhead isolation on Payment Service database operations.\n3. Add circuit breaker for DB queries with graceful fallback.',
    codeDiffPreview: {
      file: 'src/main/resources/application.yml',
      before: `datasource:
  hikari:
    maximum-pool-size: 20
    connection-timeout: 30000
    idle-timeout: 600000`,
      after: `datasource:
  hikari:
    maximum-pool-size: 35
    connection-timeout: 2500
    idle-timeout: 300000
    leak-detection-threshold: 2000
bulkhead:
  paymentDb:
    max-concurrent-calls: 15
    max-wait-duration: 200ms`
    },
    diagnosedAt: 'Just now'
  }
];

export const MOCK_VERIFICATION_SUITES: VerificationSuite[] = [
  {
    id: 'VERIF-501',
    title: 'PostgreSQL Connection Pool Resilience Regression Suite',
    targetService: 'postgresql-primary',
    relatedIncidentId: 'INC-5021',
    totalChecks: 4,
    passedChecks: 4,
    status: 'PASSED',
    verificationType: 'CHAOS_REGRESSION',
    completedAt: 'Ready for execution',
    assertions: [
      {
        name: 'Database pool exhaustion under 200 req/s load test',
        expected: 'Fail fast < 2500ms without thread starvation',
        actual: 'Avg fail-fast latency: 2420ms, 0 thread leaks',
        passed: true
      },
      {
        name: 'Bulkhead isolation limit enforcement',
        expected: 'Max 15 concurrent DB authorization calls',
        actual: 'Peak concurrent calls throttled at exactly 15',
        passed: true
      },
      {
        name: 'Circuit breaker tripping on timeout threshold',
        expected: 'Trip to HALF-OPEN after 3 consecutive failures',
        actual: 'Tripped in 4.2s, shedding load cleanly',
        passed: true
      },
      {
        name: 'Connection recovery post-traffic surge',
        expected: 'Active connections return to baseline (<5)',
        actual: 'Pool restored to 3 active connections in 5.8s',
        passed: true
      }
    ]
  }
];

export const MOCK_HISTORY_EVENTS: HistoryEvent[] = [
  {
    id: 'HIST-901',
    timestamp: '2 mins ago',
    stage: 'OBSERVE',
    title: 'INCIDENT DETECTED: Database Latency Tripped SLA Threshold',
    actor: 'ResilientX Anomaly Detector',
    service: 'postgresql-primary',
    outcome: 'FAILURE',
    details: 'Database latency reached 1,850ms. Payment Service and Order Service cascading timeouts detected.'
  },
  {
    id: 'HIST-902',
    timestamp: '14 mins ago',
    stage: 'OBSERVE',
    title: 'HikariCP Connection Pool Saturation Warning',
    actor: 'Database Sentinel',
    service: 'postgresql-primary',
    outcome: 'WARNING',
    details: '0 idle connections remaining in pool.'
  }
];
