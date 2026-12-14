import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setAdminLoggedIn } from '../utils/storage';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === 'admin@fitzone.com' && password === 'admin123') {
      setAdminLoggedIn(true);
      navigate('/admin');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="admin-login-container">
      <div className="card admin-login-card">
        <h2>Admin Login</h2>
        <p>Enter your credentials to access the dashboard.</p>
        {error && <p className="error" style={{ marginBottom: '15px' }}>{error}</p>}
        <p className="demo-auth-note">
          Demo only: this local account is not production authentication.
        </p>
        <form onSubmit={handleLogin}>
          <div className="form-group" style={{ marginBottom: '15px' }}>
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              autoComplete="username"
              required 
            />
          </div>
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              autoComplete="current-password"
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
