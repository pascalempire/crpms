import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function PaymentForm() {
  const [records, setRecords] = useState([]);
  const [payment, setPayment] = useState({
    recordId: '', amountPaid: '', receiverName: '', paymentDate: '',
  });
  const [msg, setMsg]     = useState('');
  const [error, setError] = useState('');
  const navigate          = useNavigate();

  useEffect(() => {
    api.get('/records').then(r => r.json()).then(data => setRecords(data));
  }, []);

  const submit = async () => {
    setMsg(''); setError('');
    try {
      const res = await api.post('/payments', payment);
      if (res.ok) {
        setMsg('Payment recorded successfully!');
        setPayment({ recordId: '', amountPaid: '', receiverName: '', paymentDate: '' });
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to record payment');
      }
    } catch { setError('Network error'); }
  };

  const s = { width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' };

  return (
    <div style={{ maxWidth: '500px', margin: '60px auto', padding: '30px',
                  border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Record Payment</h2>
      <select style={s} value={payment.recordId}
        onChange={(e) => setPayment({ ...payment, recordId: e.target.value })}>
        <option value=''>-- Select Service Record --</option>
        {records.map(r => (
          <option key={r._id} value={r._id}>
            {r.car?.plateNumber} — {r.service?.serviceName}
          </option>
        ))}
      </select>
      <input style={s} type='number' placeholder='Amount Paid (RWF)' value={payment.amountPaid}
        onChange={(e) => setPayment({ ...payment, amountPaid: e.target.value })} />
      <input style={s} placeholder='Receiver Name' value={payment.receiverName}
        onChange={(e) => setPayment({ ...payment, receiverName: e.target.value })} />
      <input style={s} type='date' value={payment.paymentDate}
        onChange={(e) => setPayment({ ...payment, paymentDate: e.target.value })} />
      <button style={{ padding: '10px 20px', backgroundColor: '#1B3A6B', color: 'white',
                       border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}
        onClick={submit}>Save Payment</button>
      <button style={{ padding: '10px 20px', backgroundColor: '#888', color: 'white',
                       border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        onClick={() => navigate('/dashboard')}>Back</button>
      {msg   && <p style={{ color: 'green', marginTop: '10px' }}>{msg}</p>}
      {error && <p style={{ color: 'red',   marginTop: '10px' }}>{error}</p>}
    </div>
  );
}
export default PaymentForm;
