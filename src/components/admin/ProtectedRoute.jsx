import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { authService } from '../../services/authService';

function ProtectedRoute({ children }) {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    let active = true;
    authService.me()
      .then(() => active && setStatus('authenticated'))
      .catch(() => active && setStatus('unauthenticated'));
    return () => { active = false; };
  }, []);

  if (status === 'checking') return null;
  if (status === 'unauthenticated') return <Navigate to="/admin/login" replace />;
  return children;
}

export default ProtectedRoute;
