import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth, AuthProvider } from "./contexts/AuthContext";

import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Companies from "./pages/Companies";
import NewQuote from "./pages/NewQuote";
import Quotes from "./pages/Quotes";
import QuoteDetails from "./pages/QuoteDetails";
import Invoices from "./pages/Invoices";
import ClientDashboard from "./pages/ClientDashboard";
import ClientQuoteView from "./pages/ClientQuoteView";
import PaymentPage from "./pages/PaymentPage";
import PaymentSuccess from "./pages/PaymentSuccess";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";
import ClientNavbar from "./components/ClientNavbar";
import AdminLayout from "./components/AdminLayout";
import SignupSection from "./components/SignupSection";
import NotFound from "./pages/NotFound";
import ClientFreelancer from "./pages/ClientFreelancer";
import ProfilClient from "./pages/ProfileClient";
import QuotesClient from "./pages/QuotesClient";
import NewInvoice from "./pages/NewInvoice";
import InvoicesClient from "./pages/InvoicesClient";

const PrivateRoute = ({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles: string[];
}) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  if (!user || !allowedRoles.includes(user.role || "")) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

const AppRoutes = () => {
  const { isAuthenticated, user } = useAuth();
  const userRole = user?.role || null;

  return (
    <Routes>
      {/* Page publique */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            userRole === "freelancer" ? (
              <Navigate to="/dashboard" replace />
            ) : userRole === "client" ? (
              <Navigate to="/client/dashboard" replace />
            ) : userRole === "admin" ? (
              <Navigate to="/admin/dashboard" replace />
            ) : (
              <Index />
            )
          ) : (
            <Index />
          )
        }
      />
      <Route 
      path="/signup" 
      element={<SignupSection />} 
      />
      {/* Routes Freelancer */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute allowedRoles={["freelancer"]}>
            <Navbar />
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute allowedRoles={["freelancer"]}>
            <Navbar />
            <Profile />
          </PrivateRoute>
        }
      />
      <Route
        path="/companies"
        element={
          <PrivateRoute allowedRoles={["freelancer"]}>
            <Navbar />
            <Companies />
          </PrivateRoute>
        }
      />
      <Route
        path="/quotes"
        element={
          <PrivateRoute allowedRoles={["freelancer"]}>
            <Navbar />
            <Quotes />
          </PrivateRoute>
        }
      />
      <Route
        path="/quotes/new"
        element={
          <PrivateRoute allowedRoles={["freelancer"]}>
            <Navbar />
            <NewQuote />
          </PrivateRoute>
        }
      />
      <Route
        path="/quotes/:id"
        element={
          <PrivateRoute allowedRoles={["freelancer"]}>
            <Navbar />
            <QuoteDetails />
          </PrivateRoute>
        }
      />
      <Route
        path="/invoices"
        element={
          <PrivateRoute allowedRoles={["freelancer"]}>
            <Navbar />
            <Invoices />
          </PrivateRoute>
        }
      />
      <Route
        path="/invoices/new"
        element={
          <PrivateRoute allowedRoles={["freelancer"]}>
            <Navbar />
            <NewInvoice />
          </PrivateRoute>
        }
      />
      {/* Routes Client */}
      <Route
        path="/client/dashboard"
        element={
          <PrivateRoute allowedRoles={["client"]}>
            <ClientNavbar />
            <ClientDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/client/quotes"
        element={
          <PrivateRoute allowedRoles={["client"]}>
            <ClientNavbar />
            <QuotesClient />
          </PrivateRoute>
        }
      />
      <Route
        path="/client/profile"
        element={
          <PrivateRoute allowedRoles={["client"]}>
            <ClientNavbar />
            <ProfilClient />
          </PrivateRoute>
        }
      />
      <Route
        path="/client/quotes/:id"
        element={
          <PrivateRoute allowedRoles={["client"]}>
            <ClientNavbar />
            <ClientQuoteView />
          </PrivateRoute>
        }
      />
      <Route
        path="/client/invoices"
        element={
          <PrivateRoute allowedRoles={["client"]}>
            <ClientNavbar />
            <InvoicesClient />
          </PrivateRoute>
        }
      />
      <Route
        path="/payment/:id"
        element={
          <PrivateRoute allowedRoles={["client"]}>
            <ClientNavbar />
            <PaymentPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/payment/success/:id"
        element={
          <PrivateRoute allowedRoles={["client"]}>
            <ClientNavbar />
            <PaymentSuccess />
          </PrivateRoute>
        }
      />
       <Route
        path="/client/prestataire"
        element={
          <PrivateRoute allowedRoles={["client"]}>
            <ClientNavbar />
            <ClientFreelancer />
          </PrivateRoute>
        }
      />

      {/* Routes Admin */}
      <Route
        path="/admin/dashboard"
        element={
          <PrivateRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </PrivateRoute>
        }
      />

      {/* Route 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
