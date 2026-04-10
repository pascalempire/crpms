import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function ServiceForm() {
  const [service, setService] = useState({ serviceName: '', description: '', price: '' });
  const [msg, setMsg]         = useState('');
  const [error, setError]     = useState('');
  const navigate              = useNavigate();

  const submit = async () => {
    setMsg(''); setError('');
    try {
      const res = await api.post('/services', service);
      if (res.ok) {
        setMsg('Service added successfully!');
        setService({ serviceName: '', description: '', price: '' });
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to add service');
      }
    } catch { setError('Network error'); }
  };

  const s = { width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' };
  return (
    <div style={{ maxWidth: '500px', margin: '60px auto', padding: '30px',
                  border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Add New Service</h2>
      <input style={s} placeholder='Service Name (e.g. Oil Change)' value={service.serviceName}
        onChange={(e) => setService({ ...service, serviceName: e.target.value })} />
      <input style={s} placeholder='Description' value={service.description}
        onChange={(e) => setService({ ...service, description: e.target.value })} />
      <input style={s} type='number' placeholder='Price (e.g. 15000)' value={service.price}
        onChange={(e) => setService({ ...service, price: e.target.value })} />
      <button style={{ padding: '10px 20px', backgroundColor: '#1B3A6B', color: 'white',
                       border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}
        onClick={submit}>Save Service</button>
      <button style={{ padding: '10px 20px', backgroundColor: '#888', color: 'white',
                       border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        onClick={() => navigate('/dashboard')}>Back</button>
      {msg   && <p style={{ color: 'green', marginTop: '10px' }}>{msg}</p>}
      {error && <p style={{ color: 'red',   marginTop: '10px' }}>{error}</p>}
    </div>
  );
}
export default ServiceForm;
