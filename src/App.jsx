import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import AdminNavbar from './components/AdminNavbar';
import AdminFooter from './components/AdminFooter';

// User Pages
import LandingPage from './pages/guest/LandingPage';
import Login from './pages/auth/Login';
import SignUp from './pages/auth/SignUp';
import ForgotPassword from './pages/auth/ForgotPassword';
import Profile from './pages/user/Profile';
import DoctorsAndCenters from './pages/user/DoctorsAndCenters';
import QuitSmokingPrograms from './pages/user/QuitSmokingPrograms'; 
import SmokingCounter from './pages/user/SmokingCounter';
import Community from './pages/user/Community';
import NicotineTest from './pages/user/NicotineTest';
import CancerRisk from './pages/user/CancerRisk';
import BModel from './pages/user/BModel';
import LungAwareness from './pages/user/LungAwareness';
import SmokingAwareness from './pages/user/SmokingAwareness';
import SmokingMyths from './pages/user/SmokingMyths';

// Admin Pages
import AdminHome from './pages/admin/AdminHome';
import DoctorsManagement from './pages/admin/DoctorsManagement';
import StoriesManagement from './pages/admin/StoriesManagement';
import HospitalsManagement from './pages/admin/HospitalsManagement';

import 'bootstrap/dist/css/bootstrap.min.css';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  
  if (loading) return null; // Or a loading spinner

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const LayoutHandler = ({ children }) => {
  const location = useLocation();
  const { user } = useAuth();
  const authPaths = ['/login', '/signup', '/forgot-password'];
  
  const isAuthPage = authPaths.includes(location.pathname);
  const isAdminPage = location.pathname.startsWith('/admin') || (user && user.role === 'admin');

  return (
    <>
      {!isAuthPage && (isAdminPage ? <AdminNavbar /> : <Navbar />)}
      
      <main style={{ 
        minHeight: '100vh', 
        paddingTop: 0, 
        backgroundColor: isAdminPage ? '#F9FAFB' : 'transparent' 
      }}>
        {children}
      </main>

      {!isAuthPage && (isAdminPage ? <AdminFooter /> : <Footer />)}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <LayoutHandler>
          <Routes>
            {/* Public & Auth Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            
            {/* User Routes - Protected */}
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/doctors-and-centers" element={<ProtectedRoute><DoctorsAndCenters /></ProtectedRoute>} />
            <Route path="/quit-programs" element={<ProtectedRoute><QuitSmokingPrograms /></ProtectedRoute>} />
            <Route path="/smoking-counter" element={<ProtectedRoute><SmokingCounter /></ProtectedRoute>} />
            <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
            <Route path="/nicotine-test" element={<ProtectedRoute><NicotineTest /></ProtectedRoute>} />
            <Route path="/cancer-risk" element={<ProtectedRoute><CancerRisk /></ProtectedRoute>} />
            <Route path="/bmodel" element={<ProtectedRoute><BModel /></ProtectedRoute>} />
            
            {/* Education remains public but can be protected if needed */}
            <Route path="/education/smoking-awareness" element={<SmokingAwareness />} />
            <Route path="/education/lung-cancer" element={<LungAwareness />} />
            <Route path="/education/myths-facts" element={<SmokingMyths />} />

            {/* Admin Routes - Protected */}
            <Route path="/admin" element={<ProtectedRoute role="admin"><AdminHome /></ProtectedRoute>} />
            <Route path="/admin/doctors" element={<ProtectedRoute role="admin"><DoctorsManagement /></ProtectedRoute>} />
            <Route path="/admin/stories" element={<ProtectedRoute role="admin"><StoriesManagement /></ProtectedRoute>} />
            <Route path="/admin/hospitals" element={<ProtectedRoute role="admin"><HospitalsManagement /></ProtectedRoute>} />
          </Routes>
        </LayoutHandler>
      </Router>
    </AuthProvider>
  );
}

export default App;