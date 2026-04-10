import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function CarForm() {
  const [car, setCar] = useState({
    plateNumber: '', type: '', model: '', ownerName: '', ownerPhone: '',
  });
  const [msg, setMsg]     = useState('');
  const [error, setError] = useState('');

  const navigate    = useNavigate();

  const submit = async () => {
    setMsg('');
    setError('');
    try {
      const res = await api.post('/cars', car);
      if (res.ok) {
        setMsg('Car added successfully!');
        setCar({ plateNumber: '', type: '', model: '', ownerName: '', ownerPhone: '' });
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to add car');
      }
    } 
    catch { setError('Network error'); }
  };

  const s = { width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' };

  return (
    <div style={{ maxWidth: '500px', margin: '60px auto', padding: '30px',
                  border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Add New Car</h2>
      <input style={s} placeholder='Plate Number (e.g. RAB 123 A)' value={car.plateNumber}
        onChange={(e) => setCar({ ...car, plateNumber: e.target.value })} />
      <input style={s} placeholder='Type (e.g. Sedan, SUV)' value={car.type}
        onChange={(e) => setCar({ ...car, type: e.target.value })} />
      <input style={s} placeholder='Model (e.g. Toyota Corolla)' value={car.model}
        onChange={(e) => setCar({ ...car, model: e.target.value })} />
      <input style={s} placeholder='Owner Name' value={car.ownerName}
        onChange={(e) => setCar({ ...car, ownerName: e.target.value })} />
      <input style={s} placeholder='Owner Phone' value={car.ownerPhone}
        onChange={(e) => setCar({ ...car, ownerPhone: e.target.value })} />
      <button style={{ padding: '10px 20px', backgroundColor: '#1B3A6B', color: 'white',
                       border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}
        onClick={submit}>Save Car</button>
      <button style={{ padding: '10px 20px', backgroundColor: '#888', color: 'white',
                       border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        onClick={() => navigate('/dashboard')}>Back</button>
      {<p style={{ color: 'green', marginTop: '10px' }}>{msg}</p>}
      { <p style={{ color: 'red',   marginTop: '10px' }}>{error}</p>}
    </div>
  );
}
export default CarForm;


