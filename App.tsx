import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { BusinessUnitsProvider } from './contexts/BusinessUnitsContext';
import { Toaster } from './components/ui/toaster';
import { ErrorBoundary } from './components/ErrorBoundary';

// Main Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';

// Dashboard Pages
import AdminDashboard from './pages/AdminDashboard';
import WholesalerDashboard from './pages/WholesalerDashboard';
import PharmacyDashboard from './pages/PharmacyDashboard';
import SalesRepDashboard from './pages/SalesRepDashboard';

// Design Preview
import DesignPreview from './pages/DesignPreview';

// Protected Route Component
import ProtectedRoute from './components/ProtectedRoute';
import DashboardRedirect from './components/DashboardRedirect';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <NotificationProvider>
          <BusinessUnitsProvider>
            <Router>
          <div className="min-h-screen" style={{ backgroundColor: '#F8F8FB' }}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/design-preview" element={<DesignPreview />} />

              {/* Smart Dashboard Redirect */}
              <Route path="/dashboard" element={<DashboardRedirect />} />

              {/* Protected Dashboard Routes */}
              <Route
                path="/dashboard/admin/*"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/wholesaler/*"
                element={
                  <ProtectedRoute allowedRoles={['wholesaler', 'admin']}>
                    <WholesalerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/pharmacy/*"
                element={
                  <ProtectedRoute allowedRoles={['pharmacy']}>
                    <PharmacyDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/sales/*"
                element={
                  <ProtectedRoute allowedRoles={['sales_rep']}>
                    <SalesRepDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Catch-all redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Toaster />
          </div>
          </Router>
          </BusinessUnitsProvider>
        </NotificationProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
