import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const [isAuth, setIsAuth] = useState(null); // null = still checking

  useEffect(() => {
    fetch('http://localhost:5000/api', {
      method: 'GET',
      credentials: 'include',  // sends the session cookie
    })
      .then(res => setIsAuth(res.ok)) // true if 200 OK, false if 401
      .catch(() => setIsAuth(false)); // network failure = not authenticated
  }, []); // empty [] = run once on mount, prevents infinite loop

  // Still waiting for the backend response
  if (isAuth === null) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center',
                    alignItems: 'center', height: '100vh' }}>
        <p style={{ fontSize: '18px', color: '#555' }}>
          Checking authentication...
        </p>
      </div>
    );
  }

  // No valid session → send to Login page
  if (!isAuth) {
    return <Navigate to='/' replace />;
  }

  // Valid session → render the protected page
  return children;
}

export default ProtectedRoute;
