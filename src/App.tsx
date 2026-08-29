import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { FailureLab } from './pages/FailureLab';
import { Incidents } from './pages/Incidents';
import { Diagnosis } from './pages/Diagnosis';
import { Verification } from './pages/Verification';
import { History } from './pages/History';

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="failure-lab" element={<FailureLab />} />
        <Route path="incidents" element={<Incidents />} />
        <Route path="diagnosis" element={<Diagnosis />} />
        <Route path="verification" element={<Verification />} />
        <Route path="history" element={<History />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};
