import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import {
  isAuthenticated,
  updateActivity,
  logout as logoutService
} from '../../services/authService';
import AdminLoginForm from './AdminLoginForm';

/**
 * Authentication guard component that protects admin routes
 * @param {Object} props
 * @param {React.ReactNode} props.children - Protected content to render when authenticated
 */
export default function AuthGuard({ children }) {
  const [isAuth, setIsAuth] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication status on mount
    const checkAuth = () => {
      const authenticated = isAuthenticated();
      setIsAuth(authenticated);
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  useEffect(() => {
    // Update activity timestamp on user interaction
    if (isAuth) {
      const handleActivity = () => {
        updateActivity();
      };

      // Listen for user activity
      window.addEventListener('mousemove', handleActivity);
      window.addEventListener('keydown', handleActivity);
      window.addEventListener('click', handleActivity);
      window.addEventListener('scroll', handleActivity);

      // Check session validity every minute
      const intervalId = setInterval(() => {
        if (!isAuthenticated()) {
          handleLogout();
        }
      }, 60000); // Check every minute

      return () => {
        window.removeEventListener('mousemove', handleActivity);
        window.removeEventListener('keydown', handleActivity);
        window.removeEventListener('click', handleActivity);
        window.removeEventListener('scroll', handleActivity);
        clearInterval(intervalId);
      };
    }
  }, [isAuth]);

  const handleLoginSuccess = () => {
    setIsAuth(true);
  };

  const handleLogout = () => {
    logoutService();
    setIsAuth(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuth) {
    return <AdminLoginForm onLoginSuccess={handleLoginSuccess} />;
  }

  return <>{children}</>;
}
