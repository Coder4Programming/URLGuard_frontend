import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';
import Loader from '../components/common/Loader';
import ScrollToTop from '../components/common/ScrollToTop';

const Home = lazy(() => import('../pages/Home/Home'));
const Scanner = lazy(() => import('../pages/Scanner/Scanner'));
const Dashboard = lazy(() => import('../pages/Dashboard/Dashboard'));
const ScanHistory = lazy(() => import('../pages/ScanHistory/ScanHistory'));
const ScanDetails = lazy(() => import('../pages/ScanDetails/ScanDetails'));
const ThreatIntelligence = lazy(() => import('../pages/ThreatIntelligence/ThreatIntelligence'));
const ReportCybercrime = lazy(() => import('../pages/ReportCybercrime/ReportCybercrime'));
const MyComplaints = lazy(() => import('../pages/MyComplaints/MyComplaints'));
const ComplaintDetails = lazy(() => import('../pages/ComplaintDetails/ComplaintDetails'));
const Awareness = lazy(() => import('../pages/Awareness/Awareness'));
const Research = lazy(() => import('../pages/Research/Research'));
const Developers = lazy(() => import('../pages/Developers/Developers'));
const Pricing = lazy(() => import('../pages/Pricing/Pricing'));
const About = lazy(() => import('../pages/About/About'));
const Contact = lazy(() => import('../pages/Contact/Contact'));
const Login = lazy(() => import('../pages/Login/Login'));
const Register = lazy(() => import('../pages/Register/Register'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/ResetPassword/ResetPassword'));
const VerifyEmail = lazy(() => import('../pages/VerifyEmail/VerifyEmail'));
const Settings = lazy(() => import('../pages/Settings/Settings'));
const Privacy = lazy(() => import('../pages/Privacy/Privacy'));
const Terms = lazy(() => import('../pages/Terms/Terms'));
const Admin = lazy(() => import('../pages/Admin/Admin'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader fullScreen label="Loading URLGuard module..." />}>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/threat-intelligence" element={<ThreatIntelligence />} />
          <Route path="/report-cybercrime" element={<ReportCybercrime />} />
          <Route path="/awareness" element={<Awareness />} />
          <Route path="/awareness/:slug" element={<Awareness />} />
          <Route path="/research" element={<Research />} />
          <Route path="/developers" element={<Developers />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/history" element={<ScanHistory />} />
          <Route path="/scan/:id" element={<ScanDetails />} />
          <Route path="/my-complaints" element={<MyComplaints />} />
          <Route path="/complaint/:id" element={<ComplaintDetails />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route
          element={
            <AdminRoute>
              <DashboardLayout />
            </AdminRoute>
          }
        >
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
