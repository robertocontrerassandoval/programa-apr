import { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }
    axios.get('http://localhost:3000/api/profile', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setUser(res.data))
      .catch(() => window.location.href = '/login');
  }, []);

  if (!user) return <p>Cargando...</p>;

  return (
    <div>
      <h1>Bienvenido, {user.name}</h1>
      {/* Aquí puedes agregar más componentes o datos */}
    </div>
  );
}

export default Dashboard;
