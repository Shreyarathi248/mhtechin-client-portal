import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/components/auth/AuthContext';
import { RequireAuth } from '@/components/auth/RouteGuards';
import Landing from '@/pages/Landing';
import Signup from '@/pages/Signup';
import EmailVerification from '@/pages/EmailVerification';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import Onboarding from '@/pages/Onboarding';
import Agreement from '@/pages/Agreement';
import MyProjects from '@/pages/MyProjects';
import ProjectDetails from '@/pages/ProjectDetails';
import Referral from '@/pages/Referral';
import Profile from '@/pages/Profile';
import Support from '@/pages/Support';
import NotFound from '@/pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify" element={<EmailVerification />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
          <Route path="/onboarding" element={<RequireAuth><Onboarding /></RequireAuth>} />
          <Route path="/agreement" element={<RequireAuth><Agreement /></RequireAuth>} />
          <Route path="/projects" element={<RequireAuth><MyProjects /></RequireAuth>} />
          <Route path="/projects/:id" element={<RequireAuth><ProjectDetails /></RequireAuth>} />
          <Route path="/referral" element={<RequireAuth><Referral /></RequireAuth>} />
          <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
          <Route path="/support" element={<RequireAuth><Support /></RequireAuth>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
