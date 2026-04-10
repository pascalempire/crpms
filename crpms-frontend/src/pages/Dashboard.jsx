import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Dashboard() {
  const navigate = useNavigate();

  const logout = async () => {
    await api.post('/auth/logout', {}); // destroy session on server
    navigate('/');                      // go back to Login
  };

  const btn = {
    display: 'block', width: '100%', padding: '10px', marginBottom: '8px',
    backgroundColor: '#2E75B6', color: 'white', border: 'none',
    borderRadius: '4px', cursor: 'pointer', fontSize: '15px',
  };

  return (
    <div style={{ maxWidth: '500px', margin: '60px auto', padding: '30px' }}>
      <h2 style={{ textAlign: 'center', color: '#1B3A6B' }}>CRPMS Dashboard</h2>

      <h3>Manage Data</h3>
      <button style={btn} onClick={() => navigate('/cars/add')}>Add Car</button>
      <button style={btn} onClick={() => navigate('/services/add')}>Add Service</button>
      <button style={btn} onClick={() => navigate('/records/add')}>Add Service Record</button>
      <button style={btn} onClick={() => navigate('/payments/add')}>Add Payment</button>

      <h3>View & Reports</h3>
      <button style={btn} onClick={() => navigate('/records')}>View All Records</button>
      <button style={btn} onClick={() => navigate('/report')}>Monthly Report</button>

      <h3>Account</h3>
      <button style={{ ...btn, backgroundColor: '#C35A11' }} onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
