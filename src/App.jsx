import './App.css';
import { Routes, Route, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import useBackendStatus from './hooks/useBackendStatus';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import UserProfile from './pages/UserProfile';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './hooks/AuthContext';
import { useEffect } from 'react';
import AuthCallback from './pages/AuthCallback';

const AppLayout = () => (
  <>
    <NavBar />
    <Outlet /> {/* Child routes like HomePage will render here */}
  </>
);

const AppContent = () => {
  const navigate = useNavigate()
  const location = useLocation();
  useBackendStatus();
  const { isAuthenticated, user, isLoading } = useAuth();

  useEffect(() => {
    const authPages = ['/login'];

    if (!isLoading && isAuthenticated && user && authPages.includes(location.pathname)) {
      navigate(`/profile/${user.id}`); 
    }
  }, [isAuthenticated, user, isLoading, navigate, location.pathname]);

  return (
    <main className="App">
      <Toaster position="bottom-right" reverseOrder={false} />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile/:userId" element={<UserProfile />} />
          </Route>
        </Route>
      </Routes>
    </main>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App