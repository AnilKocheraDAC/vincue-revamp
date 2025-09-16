import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import DashboardRevampPage from './pages/DashboardRevampPage';
import InventoryPage from './pages/InventoryPage';
import UsersPage from './pages/UsersPage';
import VehicleDetailPage from './pages/VehicleDetailPage';
import WinBackDashboard from './pages/WinBackDashboard';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="App">
      <Routes>
        {/* Public routes */}
        <Route 
          path="/login" 
          element={
            user ? <Navigate to="/dashboard" replace /> : <LoginPage />
          } 
        />
        
        {/* Protected routes */}
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="dashboardRevamp" element={<DashboardRevampPage />} />
          <Route path="winback" element={<WinBackDashboard />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="inventory/:id" element={<VehicleDetailPage />} />
          <Route 
            path="users" 
            element={
              <ProtectedRoute requiredRole="admin">
                <UsersPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="users/:id" 
            element={
              <ProtectedRoute requiredRole="admin">
                <div style={{ padding: '50px', textAlign: 'center' }}>
                  <h2>User Detail Page</h2>
                  <p>Coming Soon...</p>
                </div>
              </ProtectedRoute>
            } 
          />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </div>
  );
}

export default App;