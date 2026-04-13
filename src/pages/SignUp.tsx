import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && identifier && password && password === confirmPassword) {
      navigate('/home');
    }
  };

  return (
    <div className="page-container">
      <div className="glow-orb-secondary" style={{ top: '-10%', right: '-20%' }} />
      
      <div className="header-row">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Назад">
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="auth-content" style={{ marginTop: '-40px' }}>
        <h1 className="auth-title">Регистрация</h1>
        <p className="auth-subtitle">Создайте аккаунт для начала</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="text" 
              className="input-field" 
              placeholder="Имя" 
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <input 
              type="text" 
              className="input-field" 
              placeholder="Email или телефон" 
              value={identifier}
              onChange={e => setIdentifier(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <input 
              type="password" 
              className="input-field" 
              placeholder="Пароль" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <input 
              type="password" 
              className="input-field" 
              placeholder="Подтвердите пароль" 
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <div style={{ marginTop: '24px' }}>
            <button type="submit" className="btn btn-primary">Зарегистрироваться</button>
          </div>
        </form>

        <div className="text-center" style={{ marginTop: '16px' }}>
          <button className="btn btn-text" onClick={() => navigate('/signin')} type="button">
            Уже есть аккаунт? Войти
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
