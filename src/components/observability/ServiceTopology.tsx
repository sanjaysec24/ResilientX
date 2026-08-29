import React, { useState } from 'react';
import {
  Users,
  Layers,
  Server,
  Database,
  ArrowRight,
  Activity
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { StatusIndicator } from '../ui/StatusIndicator';
import { TopologyNode } from '../../types';

interface ServiceTopologyProps {
  nodes: TopologyNode[];
}

export const ServiceTopology: React.FC<ServiceTopologyProps> = ({ nodes }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(nodes[1]?.id || 'node-gateway');

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || nodes[0];

  const getNodeIcon = (type: TopologyNode['type']) => {
    switch (type) {
      case 'client':
        return <Users size={20} />;
      case 'gateway':
        return <Layers size={20} />;
      case 'service':
        return <Server size={20} />;
      case 'database':
        return <Database size={20} />;
    }
  };

  const getServiceTypeColor = (type: TopologyNode['type']) => {
    switch (type) {
      case 'client':
        return { bg: '#E8F0FE', border: '#4285F4', text: '#1a73e8' };
      case 'gateway':
        return { bg: '#F3E8FF', border: '#A855F7', text: '#7e22ce' };
      case 'service':
        return { bg: '#E8F0FE', border: '#1A73E8', text: '#185abc' };
      case 'database':
        return { bg: '#FEF7E0', border: '#FBBC04', text: '#b06000' };
    }
  };

  return (
    <Card padding="none" style={{ overflow: 'hidden' }}>
      {/* Panel Header */}
      <div
        style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={18} color="var(--google-blue)" />
          <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
            End-to-End Service Topology & Request Flow
          </h3>
          <Badge variant="blue" size="sm">
            Live Stream
          </Badge>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
          <StatusIndicator status="HEALTHY" size="sm" label="5/5 Nodes Resilient" />
        </div>
      </div>

      {/* Main Visual Topology Pipeline */}
      <div
        style={{
          padding: '24px 20px',
          backgroundColor: '#FAFCFF',
          borderBottom: '1px solid var(--border-light)',
          overflowX: 'auto'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minWidth: '780px',
            gap: '12px'
          }}
        >
          {nodes.map((node, index) => {
            const isSelected = node.id === selectedNodeId;
            const colors = getServiceTypeColor(node.type);

            return (
              <React.Fragment key={node.id}>
                {/* Topology Node Card */}
                <div
                  onClick={() => setSelectedNodeId(node.id)}
                  style={{
                    flex: '1 1 0px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '16px 12px',
                    backgroundColor: isSelected ? '#FFFFFF' : '#FFFFFF',
                    border: isSelected ? `2px solid var(--google-blue)` : '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: isSelected
                      ? '0 4px 12px rgba(66, 133, 244, 0.18)'
                      : '0 1px 3px rgba(60, 64, 67, 0.08)',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'all 0.15s ease',
                    minWidth: '135px'
                  }}
                >
                  {/* Status Indicator Pip */}
                  <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                    <StatusIndicator status={node.status} size="sm" showPulse={false} />
                  </div>

                  {/* Icon */}
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: colors.bg,
                      color: colors.text,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '10px',
                      border: `1px solid ${colors.border}`
                    }}
                  >
                    {getNodeIcon(node.type)}
                  </div>

                  {/* Node Name */}
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      textAlign: 'center',
                      letterSpacing: '0.02em',
                      marginBottom: '4px'
                    }}
                  >
                    {node.name}
                  </span>

                  {/* Protocol Pill */}
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '10px',
                      padding: '1px 6px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-light)',
                      marginBottom: '8px'
                    }}
                  >
                    {node.protocol}
                  </span>

                  {/* Metric Snapshot */}
                  <div
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      borderTop: '1px solid var(--border-light)',
                      paddingTop: '6px',
                      fontSize: '10px',
                      color: 'var(--text-muted)'
                    }}
                  >
                    <span>Latency:</span>
                    <span className="font-mono" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                      {node.latency}
                    </span>
                  </div>
                </div>

                {/* Arrow Connector between nodes */}
                {index < nodes.length - 1 && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '0 4px',
                      flexShrink: 0
                    }}
                  >
                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--google-blue)', fontWeight: 600 }}>
                      gRPC / TLS
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--google-blue)'
                      }}
                    >
                      <ArrowRight size={18} />
                    </div>
                    <span className="font-mono" style={{ fontSize: '9px', color: 'var(--text-muted)' }}>
                      {nodes[index + 1].latency}
                    </span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Node Technical Telemetry Inspector Drawer */}
      {selectedNode && (
        <div
          style={{
            padding: '14px 20px',
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: 'var(--google-blue-surface)',
                color: 'var(--google-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {getNodeIcon(selectedNode.type)}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {selectedNode.name}
                </span>
                <span className="font-mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  ({selectedNode.host})
                </span>
                <Badge variant="green" size="sm">
                  {selectedNode.status}
                </Badge>
              </div>
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                {selectedNode.details}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div>
              <span style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Throughput
              </span>
              <span className="font-mono" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {selectedNode.rpm}
              </span>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Round-Trip
              </span>
              <span className="font-mono" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--google-blue)' }}>
                {selectedNode.latency}
              </span>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Error Rate
              </span>
              <span className="font-mono" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--google-green)' }}>
                {selectedNode.errorRate}
              </span>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};
