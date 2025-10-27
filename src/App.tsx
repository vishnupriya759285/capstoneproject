import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import JobSearchPage from './pages/JobSearchPage';
import JobDetailsPage from './pages/JobDetailsPage';
import SeekerDashboardPage from './pages/SeekerDashboardPage';
import EmployerDashboardPage from './pages/EmployerDashboardPage';
import PostJobPage from './pages/PostJobPage';
import ProfilePage from './pages/ProfilePage';
import ApplicantsPage from './pages/ApplicantsPage';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/preview_page.html" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/jobs" element={<JobSearchPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />

        {/* Job Seeker Routes */}
        <Route path="/seeker/dashboard" element={<SeekerDashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        {/* Employer Routes */}
        <Route path="/employer/dashboard" element={<EmployerDashboardPage />} />
        <Route path="/employer/post-job" element={<PostJobPage />} />
        <Route path="/employer/applicants" element={<ApplicantsPage />} />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
