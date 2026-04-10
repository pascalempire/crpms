import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function RecordForm() {
  const [cars, setCars]         = useState([]);
  const [services, setServices] = useState([]);
  const [record, setRecord]     = useState({
    carId: '', serviceId: '', date: '', mechanicName: '',
  });
  const [msg, setMsg]     = useState('');
  const [error, setError] = useState('');
  const navigate          = useNavigate();

  // Load cars and services when the page opens
  useEffect(() => {
    api.get('/cars').then(r => r.json()).then(data => setCars(data));
    api.get('/services').then(r => r.json()).then(data => setServices(data));
  }, []);

  const submit = async () => {
    setMsg(''); setError('');
    try {
      const res = await api.post('/records', record);
      if (res.ok) {
        setMsg('Service record added!');
        setRecord({ carId: '', serviceId: '', date: '', mechanicName: '' });
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to add record');
      }
    } catch { setError('Network error'); }
  };

  const s = { width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' };

  return (
    <div style={{ maxWidth: '500px', margin: '60px auto', padding: '30px',
                  border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Add Service Record</h2>
      <select style={s} value={record.carId}
        onChange={(e) => setRecord({ ...record, carId: e.target.value })}>
        <option value=''>-- Select Car --</option>
        {cars.map(c => (
          <option key={c._id} value={c._id}>{c.plateNumber} — {c.model}</option>
        ))}
      </select>
      <select style={s} value={record.serviceId}
        onChange={(e) => setRecord({ ...record, serviceId: e.target.value })}>
        <option value=''>-- Select Service --</option>
        {services.map(sv => (
          <option key={sv._id} value={sv._id}>{sv.serviceName} — {sv.price} RWF</option>
        ))}
      </select>
      <input style={s} type='date' value={record.date}
        onChange={(e) => setRecord({ ...record, date: e.target.value })} />
      <input style={s} placeholder='Mechanic Name' value={record.mechanicName}
        onChange={(e) => setRecord({ ...record, mechanicName: e.target.value })} />
      <button style={{ padding: '10px 20px', backgroundColor: '#1B3A6B', color: 'white',
                       border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}
        onClick={submit}>Save Record</button>
      <button style={{ padding: '10px 20px', backgroundColor: '#888', color: 'white',
                       border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        onClick={() => navigate('/dashboard')}>Back</button>
      {msg   && <p style={{ color: 'green', marginTop: '10px' }}>{msg}</p>}
      {error && <p style={{ color: 'red',   marginTop: '10px' }}>{error}</p>}
    </div>
  );
}
export default RecordForm;
