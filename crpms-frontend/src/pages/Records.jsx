import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Record() {
  const [records, setRecords] = useState([]);
  const navigate              = useNavigate();

  const fetchRecords = () => {
    api.get('/records').then(r => r.json()).then(data => setRecords(data));
  };

  useEffect(() => { fetchRecords(); }, []);

  const deleteRecord = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    await api.delete(`/records/${id}`);
    fetchRecords(); // refresh list after deleting
  };

  const th = { padding: '10px', border: '1px solid #ddd' };
  const td = { padding: '10px', border: '1px solid #ddd' };

  return (
    <div style={{ maxWidth: '900px', margin: '60px auto', padding: '20px' }}>
      <h2>Service Records</h2>
      <button style={{ marginBottom: '16px', padding: '10px 20px',
                       backgroundColor: '#1B3A6B', color: 'white',
                       border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        onClick={() => navigate('/records/add')}>+ Add New Record</button>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#1B3A6B', color: 'white' }}>
            <th style={th}>Car Plate</th>
            <th style={th}>Service</th>
            <th style={th}>Mechanic</th>
            <th style={th}>Date</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr key={r._id} style={{ backgroundColor: i % 2 === 0 ? '#fff' : '#f7fbff' }}>
              <td style={td}>{r.car?.plateNumber}</td>
              <td style={td}>{r.service?.serviceName}</td>
              <td style={td}>{r.mechanicName}</td>
              <td style={td}>{r.date?.substring(0, 10)}</td>
              <td style={td}>
                <button
                  style={{ marginRight: '6px', padding: '6px 12px',
                           backgroundColor: '#C35A11', color: 'white',
                           border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  onClick={() => deleteRecord(r._id)}>Delete</button>
                <button
                  style={{ padding: '6px 12px', backgroundColor: '#2E75B6',
                           color: 'white', border: 'none', borderRadius: '4px',
                           cursor: 'pointer' }}
                  onClick={() => navigate(`/bill/${r._id}`)}>View Bill</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#888',
                       color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
    </div>
  );
}
export default Record;
