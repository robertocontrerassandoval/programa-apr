import { useState } from 'react';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async e => {
  e.preventDefault();
  try {
    const res = await axios.post('http://localhost:3000/api/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    window.location.href = '/'; // redirige al dashboard
  } catch (error) {
  console.error('Error completo:', error.response); // 👈 importante
  if (error.response?.data?.message) {
    setError(error.response.data.message);
  } else {
    setError('Error desconocido al iniciar sesión');
  }
}

};

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Entrar</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}

export default Login;
