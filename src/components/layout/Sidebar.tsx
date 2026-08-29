import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Flame,
  AlertTriangle,
  Activity,
  ShieldCheck,
  History,
  Shield,
  Cpu
} from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  badge?: string;
  badgeColor?: 'blue' | 'yellow' | 'red' | 'green' | 'purple';
}

export const Sidebar: React.FC = () => {
  const navItems: NavItem[] = [
    {
      name: 'Dashboard',
      path: '/',
      icon: <LayoutDashboard size={18} />
    },
    {
      name: 'Failure Lab',
      path: '/failure-lab',
      icon: <Flame size={18} />,
      badge: 'Chaos',
      badgeColor: 'yellow'
    },
    {
      name: 'Incidents',
      path: '/incidents',
      icon: <AlertTriangle size={18} />,
      badge: '2 Active',
      badgeColor: 'red'
    },
    {
      name: 'Diagnosis',
      path: '/diagnosis',
      icon: <Activity size={18} />,
      badge: 'AI RCA',
      badgeColor: 'purple'
    },
    {
      name: 'Verification',
      path: '/verification',
      icon: <ShieldCheck size={18} />,
      badge: 'Gates',
      badgeColor: 'green'
    },
    {
      name: 'History',
      path: '/history',
      icon: <History size={18} />
    }
  ];

  return (
    <aside
      style={{
        width: 'var(--sidebar-width)',
        height: '100vh',
        backgroundColor: '#FFFFFF',
        borderRight: '1px solid var(--border-light)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 60
      }}
    >
      {/* Brand Header */}
      <div
        style={{
          height: 'var(--header-height)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          borderBottom: '1px solid var(--border-light)',
          gap: '10px'
        }}
      >
        <div
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            backgroundColor: 'var(--google-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 2px 5px rgba(66, 133, 244, 0.3)'
          }}
        >
          <Shield size={20} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span
              style={{
                fontSize: '17px',
                fontWeight: 800,
                color: 'var(--text-primary)',
                letterSpacing: '-0.03em'
              }}
            >
              Resilient<span style={{ color: 'var(--google-blue)' }}>X</span>
            </span>
          </div>
          <span
            style={{
              fontSize: '10px',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}
          >
            Resilience Engineering
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <div style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
        <div
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            padding: '4px 12px 10px 12px'
          }}
        >
          Resilience Platform
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '9px 12px',
                borderRadius: 'var(--radius-md)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: isActive ? 600 : 500,
                color: isActive ? 'var(--google-blue-hover)' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--google-blue-surface)' : 'transparent',
                borderLeft: isActive ? '3px solid var(--google-blue)' : '3px solid transparent',
                transition: 'all 0.15s ease'
              })}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ display: 'flex', alignItems: 'center' }}>{item.icon}</span>
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor:
                      item.badgeColor === 'red'
                        ? 'var(--google-red-surface)'
                        : item.badgeColor === 'yellow'
                        ? 'var(--google-yellow-surface)'
                        : item.badgeColor === 'green'
                        ? 'var(--google-green-surface)'
                        : item.badgeColor === 'purple'
                        ? 'var(--brand-purple-surface)'
                        : 'var(--google-blue-surface)',
                    color:
                      item.badgeColor === 'red'
                        ? '#c5221f'
                        : item.badgeColor === 'yellow'
                        ? '#b06000'
                        : item.badgeColor === 'green'
                        ? '#137333'
                        : item.badgeColor === 'purple'
                        ? '#7e22ce'
                        : '#1a73e8'
                  }}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Workflow Pipeline Quick Peek */}
        <div
          style={{
            marginTop: '28px',
            padding: '14px',
            backgroundColor: 'var(--bg-app)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)'
          }}
        >
          <div
            style={{
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--text-secondary)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <span>Core Pipeline</span>
            <Cpu size={14} color="var(--google-blue)" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--google-blue)' }} />
              <span style={{ fontWeight: 600 }}>OBSERVE</span>
              <span style={{ color: 'var(--text-muted)' }}>Telemetry</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--google-yellow)' }} />
              <span style={{ fontWeight: 600 }}>REPRODUCE</span>
              <span style={{ color: 'var(--text-muted)' }}>Chaos</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--google-red)' }} />
              <span style={{ fontWeight: 600 }}>DIAGNOSE</span>
              <span style={{ color: 'var(--text-muted)' }}>AI Root Cause</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--brand-purple-light)' }} />
              <span style={{ fontWeight: 600 }}>FIX</span>
              <span style={{ color: 'var(--text-muted)' }}>Remediation</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--google-green)' }} />
              <span style={{ fontWeight: 600 }}>VERIFY</span>
              <span style={{ color: 'var(--text-muted)' }}>Chaos Gates</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div
        style={{
          padding: '14px 18px',
          borderTop: '1px solid var(--border-light)',
          backgroundColor: '#FFFFFF',
          fontSize: '11px',
          color: 'var(--text-secondary)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span>Sandbox Mode</span>
          <span
            className="font-mono"
            style={{
              padding: '1px 6px',
              backgroundColor: 'var(--google-green-surface)',
              color: '#137333',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 600,
              fontSize: '10px'
            }}
          >
            ACTIVE
          </span>
        </div>
      </div>
    </aside>
  );
};
