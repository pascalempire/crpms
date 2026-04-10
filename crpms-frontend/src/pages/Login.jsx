import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const login = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', credentials);
      if (res.ok) {
        navigate('/dashboard'); // session cookie is now in the browser
      } else {
        const data = await res.json();
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const s = { width: '100%', padding: '10px', marginBottom: '12px', boxSizing: 'border-box' };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '30px',
                  border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', color: '#1B3A6B' }}>CRPMS Login</h2>
      <input style={s} placeholder='Username'
        onChange={(e) => setCredentials({ ...credentials, username: e.target.value })} />
      <input style={s} type='password' placeholder='Password'
        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })} />
      <button
        style={{ width: '100%', padding: '10px', backgroundColor: '#1B3A6B',
                 color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        onClick={login} disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
      {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
    </div>
  );
}

export default Login;
