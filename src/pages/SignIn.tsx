import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (identifier && password) {
      navigate('/home');
    }
  };

  return (
    <div className="page-container">
      <div className="glow-orb" style={{ top: '-10%', left: '-20%' }} />
      
      <div className="header-row">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Назад">
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="auth-content">
        <h1 className="auth-title">Вход</h1>
        <p className="auth-subtitle">Войдите, чтобы продолжить покупки</p>

        <form className="auth-form" onSubmit={handleSubmit}>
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

          <div style={{ marginTop: '24px' }}>
            <button type="submit" className="btn btn-primary">Войти</button>
          </div>
        </form>

        <div className="text-center" style={{ marginTop: '16px' }}>
          <button className="btn btn-text" onClick={() => navigate('/signup')} type="button">
            Нет аккаунта? Зарегистрироваться
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
