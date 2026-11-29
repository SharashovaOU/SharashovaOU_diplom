import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
   
    // Пока имитация входа (позже свяжем с вашим сервером)
    if (email === 'admin@mail.ru') {
      localStorage.setItem('role', 'admin');
      navigate('/admin'); // Отправляем в админку
    } else {
      localStorage.setItem('role', 'student');
      localStorage.setItem('userName', email);
      navigate('/profile'); // Отправляем в кабинет ученика
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', fontFamily: 'Arial' }}>
      <h2>Вход в кабинет</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ padding: '10px' }}
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ padding: '10px' }}
        />
        <button type="submit" style={{ padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Войти
        </button>
      </form>
     
      <p style={{ marginTop: '20px' }}>
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
      <p><Link to="/">← На главную</Link></p>
    </div>
  );
}