import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Login } from './pages/Login';
import { EmployeeDashboard } from './pages/EmployeeDashboard';
import { AdminOverview } from './pages/AdminOverview';
import { useAuth } from './contexts/AuthContext';

const App: React.FC = () => {
  const { loading, profile } = useAuth(); // Re-added profile

  if (loading) return null;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<Layout />}>
        {/* Protected Routes */}
        <Route
          path="/"
          element={
            profile?.role === 'admin' ? <AdminOverview /> : <EmployeeDashboard />
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
