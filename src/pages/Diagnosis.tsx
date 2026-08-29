import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  FileCode,
  Wrench,
  ShieldCheck,
  ArrowRight,
  Layers,
  Check,
  Eye
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useIncident } from '../context/IncidentContext';

export const Diagnosis: React.FC = () => {
  const navigate = useNavigate();
  const { isFixApproved, approveRemediation } = useIncident();
  const [isReviewOpen, setIsReviewOpen] = useState<boolean>(false);

  const evidenceChecklist = [
    {
      title: 'Database latency increased',
      detail: 'P99 query latency jumped from 3.8ms baseline to 1,850ms during connection acquisition.'
    },
    {
      title: 'Payment latency increased afterwards',
      detail: 'Payment authorization response times surged to 1,420ms after waiting on DB pool lease availability.'
    },
    {
      title: 'PostgreSQL appears on the critical path',
      detail: 'Topological analysis confirms both Order and Payment services rely on the PostgreSQL primary write replica.'
    },
    {
      title: 'Timeout errors detected downstream',
      detail: 'API Gateway surfaced cascading HTTP 504 Gateway Timeouts as gRPC deadline thresholds were exceeded.'
    }
  ];

  const causalSteps = [
    {
      step: '01',
      title: 'Connection Pool Starvation on Primary Database',
      desc: 'PostgreSQL HikariCP connection pool was configured with a 20-connection ceiling and unbounded 30,000ms acquisition timeout.'
    },
    {
      step: '02',
      title: 'Downstream Payment Worker Thread Block',
      desc: 'Payment Service worker threads blocked synchronously waiting for available database pool permits, exhausting internal thread buffers.'
    },
    {
      step: '03',
      title: 'Upstream gRPC Deadline Exceeded',
      desc: 'Order Service gRPC RPC calls to Payment Service breached their 2,000ms timeout budget and failed with status DEADLINE_EXCEEDED.'
    },
    {
      step: '04',
      title: 'Ingress HTTP 504 Gateway Timeout Cascade',
      desc: 'API Gateway dropped caller sockets and returned HTTP 504 errors to checkout end-users, manifesting the observed incident.'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Top Header */}
      <SectionHeader
        title="AI DIAGNOSIS"
        description="Automated root cause synthesis and developer-in-the-loop resilience remediation."
        badge={
          <Badge variant={isFixApproved ? 'green' : 'purple'} size="md">
            {isFixApproved ? 'STAGE 4: FIX APPROVED' : 'STAGE 3: DIAGNOSE'}
          </Badge>
        }
        action={
          isFixApproved ? (
            <Button
              variant="success"
              size="sm"
              icon={<ShieldCheck size={14} />}
              onClick={() => navigate('/verification')}
            >
              Proceed to Verification
            </Button>
          ) : (
            <Badge variant="purple" size="sm">
              AI Confidence: 94% (Developer Review Required)
            </Badge>
          )
        }
      />

      {/* Fix Approved Confirmation Banner */}
      {isFixApproved && (
        <div
          style={{
            padding: '16px 20px',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'var(--google-green-surface)',
            border: '1.5px solid var(--google-green-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'var(--google-green)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Check size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '14px', fontWeight: 800, color: '#137333' }}>
                  FIX APPROVED
                </span>
                <span className="font-mono" style={{ fontSize: '12px', color: '#137333' }}>
                  (Staged in Isolated Sandbox)
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Remediation configuration has been approved by the developer. Staged for automated chaos regression testing.
              </p>
            </div>
          </div>

          <Button
            variant="success"
            size="md"
            icon={<ArrowRight size={15} />}
            iconPosition="right"
            onClick={() => navigate('/verification')}
          >
            Run Chaos Verification Gates
          </Button>
        </div>
      )}

      {/* Main Grid: AI Diagnosis & Root Cause Analysis */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column: Probable Root Cause & Evidence (7 cols) */}
        <div className="col-span-7" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Card: Probable Root Cause */}
          <Card padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={18} color="var(--brand-purple)" />
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)' }}>
                  Probable Root Cause
                </h3>
              </div>
              <Badge variant="purple" size="sm">
                94% AI Confidence
              </Badge>
            </div>

            {/* Target Root Cause Text */}
            <div
              style={{
                padding: '16px 20px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--brand-purple-surface)',
                border: '1.5px solid var(--brand-purple-border)',
                marginBottom: '20px'
              }}
            >
              <p
                style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  lineHeight: 1.5
                }}
              >
                Database latency is causing connection pressure and downstream Payment Service timeouts.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <span>Root Service: <strong className="font-mono" style={{ color: 'var(--text-primary)' }}>PostgreSQL</strong></span>
                <span>•</span>
                <span>Impacted: <strong className="font-mono" style={{ color: 'var(--text-primary)' }}>Payment Service, Order Service</strong></span>
              </div>
            </div>

            {/* Evidence Checklist Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Correlated Telemetry Evidence
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {evidenceChecklist.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-app)',
                      border: '1px solid var(--border-light)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px'
                    }}
                  >
                    <div
                      style={{
                        color: 'var(--google-green)',
                        fontWeight: 800,
                        fontSize: '15px',
                        lineHeight: 1.2
                      }}
                    >
                      ✓
                    </div>
                    <div>
                      <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
                        {item.title}
                      </strong>
                      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.4 }}>
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Explanation Section: How Evidence Leads to Diagnosis */}
            <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-light)' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Layers size={16} color="var(--google-blue)" />
                Causal Propagation Chain (How Evidence Leads to Diagnosis)
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {causalSteps.map((step) => (
                  <div
                    key={step.step}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '10px 14px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)'
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '2px 6px',
                        borderRadius: 'var(--radius-xs)',
                        backgroundColor: 'var(--google-blue-surface)',
                        color: 'var(--google-blue)'
                      }}
                    >
                      {step.step}
                    </span>
                    <div>
                      <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {step.title}
                      </span>
                      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.4 }}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: RECOMMENDED REMEDIATION & Approval Actions (5 cols) */}
        <div className="col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Card: RECOMMENDED REMEDIATION */}
          <Card padding="lg" style={{ border: '1px solid var(--brand-purple-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Wrench size={18} color="var(--brand-purple)" />
                <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-primary)' }}>
                  RECOMMENDED REMEDIATION
                </h3>
              </div>
              <Badge variant="purple" size="sm">
                Config Patch
              </Badge>
            </div>

            {/* Targeted Recommendations List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--brand-purple-surface)',
                  border: '1px solid var(--brand-purple-border)',
                  fontSize: '13px',
                  color: 'var(--text-primary)',
                  lineHeight: 1.4,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px'
                }}
              >
                <span style={{ color: 'var(--brand-purple)', fontWeight: 800 }}>1.</span>
                <span>Review database connection-pool configuration and timeout strategy.</span>
              </div>

              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--brand-purple-surface)',
                  border: '1px solid var(--brand-purple-border)',
                  fontSize: '13px',
                  color: 'var(--text-primary)',
                  lineHeight: 1.4,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px'
                }}
              >
                <span style={{ color: 'var(--brand-purple)', fontWeight: 800 }}>2.</span>
                <span>Consider circuit-breaker protection for downstream failure handling.</span>
              </div>
            </div>

            {/* Proposed Configuration Code Diff Preview */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FileCode size={14} color="var(--text-secondary)" />
                  <span className="font-mono" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    application.yml (PostgreSQL Pool & Resilience)
                  </span>
                </div>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Unified YAML Diff</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid #334155' }}>
                {/* Diff Header */}
                <div style={{ padding: '6px 12px', backgroundColor: '#0F172A', color: '#94A3B8', fontSize: '10px', fontFamily: 'var(--font-mono)' }}>
                  @@ -12,6 +12,12 @@ datasource.hikari & resilience4j
                </div>

                <pre
                  style={{
                    backgroundColor: '#1E293B',
                    padding: '12px',
                    fontSize: '11px',
                    lineHeight: 1.45,
                    fontFamily: 'var(--font-mono)',
                    overflowX: 'auto',
                    margin: 0
                  }}
                >
                  <div style={{ color: '#94A3B8' }}> datasource:</div>
                  <div style={{ color: '#94A3B8' }}>   hikari:</div>
                  <div style={{ color: '#F87171', backgroundColor: 'rgba(239, 68, 68, 0.15)' }}>-    maximum-pool-size: 20</div>
                  <div style={{ color: '#F87171', backgroundColor: 'rgba(239, 68, 68, 0.15)' }}>-    connection-timeout: 30000</div>
                  <div style={{ color: '#4ADE80', backgroundColor: 'rgba(74, 222, 128, 0.15)' }}>+    maximum-pool-size: 35</div>
                  <div style={{ color: '#4ADE80', backgroundColor: 'rgba(74, 222, 128, 0.15)' }}>+    connection-timeout: 2500</div>
                  <div style={{ color: '#4ADE80', backgroundColor: 'rgba(74, 222, 128, 0.15)' }}>+    leak-detection-threshold: 2000</div>
                  <div style={{ color: '#4ADE80', backgroundColor: 'rgba(74, 222, 128, 0.15)' }}>+resilience4j.circuitbreaker:</div>
                  <div style={{ color: '#4ADE80', backgroundColor: 'rgba(74, 222, 128, 0.15)' }}>+  paymentDb:</div>
                  <div style={{ color: '#4ADE80', backgroundColor: 'rgba(74, 222, 128, 0.15)' }}>+    failure-rate-threshold: 50</div>
                  <div style={{ color: '#4ADE80', backgroundColor: 'rgba(74, 222, 128, 0.15)' }}>+    wait-duration-in-open-state: 5000ms</div>
                </pre>
              </div>
            </div>

            {/* Action Buttons: [ REVIEW RECOMMENDATION ] & [ APPROVE REMEDIATION ] */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Button
                variant="secondary"
                size="md"
                fullWidth
                icon={<Eye size={15} />}
                onClick={() => setIsReviewOpen(!isReviewOpen)}
              >
                {isReviewOpen ? 'HIDE REVIEW DETAILS' : 'REVIEW RECOMMENDATION'}
              </Button>

              <Button
                variant="purple"
                size="lg"
                fullWidth
                disabled={isFixApproved}
                icon={isFixApproved ? <Check size={18} /> : <Wrench size={18} />}
                onClick={() => approveRemediation()}
                style={{
                  backgroundColor: isFixApproved ? 'var(--google-green)' : 'var(--brand-purple)',
                  letterSpacing: '0.04em',
                  fontSize: '13px'
                }}
              >
                {isFixApproved ? 'FIX APPROVED (STAGED)' : 'APPROVE REMEDIATION'}
              </Button>
            </div>
          </Card>

          {/* Technical Review Drawer / Expanded Analysis */}
          {isReviewOpen && (
            <Card padding="md" style={{ border: '1px solid var(--google-blue-border)', backgroundColor: '#F8FAFD' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                Technical Remediation Review
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <div>
                  <strong>• Connection Pool Expansion:</strong> Increases pool from 20 to 35 connections (+75% concurrency buffer).
                </div>
                <div>
                  <strong>• Fail-Fast Timeout:</strong> Reduces connection acquisition wait from 30,000ms to 2,500ms, preventing thread queue starvation.
                </div>
                <div>
                  <strong>• Circuit Breaker Trip:</strong> Protects Payment Service by shedding load when database error rate exceeds 50% for 5 consecutive calls.
                </div>
                <div>
                  <strong>• Safety Rollback:</strong> Changes are isolated to sandbox YAML parameters and will not touch production deployment branches.
                </div>
              </div>
            </Card>
          )}

          {/* Advisory & Developer Control Notice */}
          <div
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-light)',
              fontSize: '11px',
              color: 'var(--text-muted)',
              lineHeight: 1.4
            }}
          >
            <strong>Developer Governance:</strong> AI provides root cause hypotheses and recommended remediation diffs. Remediation code is only staged in Sandbox after explicit developer approval. No autonomous production mutations occur.
          </div>
        </div>
      </div>
    </div>
  );
};
