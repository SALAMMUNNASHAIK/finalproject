import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Loader from './components/common/Loader';
import { SubscriptionProvider } from './context/SubscriptionContext';

const PlansPage = lazy(() => import('./pages/PlansPage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const PlanDetailsPage = lazy(() => import('./pages/PlanDetailsPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const SubscriptionDashboard = lazy(() => import('./pages/SubscriptionDashboard'));
const StreamingComparison = lazy(() => import('./components/streaming/StreamingComparison'));
const LoginPage = lazy(() => import('./pages/LoginPage'));

function App() {
  return (
    <Router>
      <SubscriptionProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />

          <main className="flex-grow">
            <Suspense fallback={
              <div className="min-h-[60vh] flex items-center justify-center">
                <Loader message="Loading page..." />
              </div>
            }>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/plans" element={<PlansPage />} />
                <Route path="/plans/:id" element={<PlanDetailsPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/subscription" element={<SubscriptionDashboard />} />
                <Route path="/compare" element={<StreamingComparison />} />
                <Route path="/login" element={<LoginPage />} />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
        </div>
      </SubscriptionProvider>
    </Router>
  );
}

export default App;
