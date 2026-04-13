import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container landing-bg">
      <div className="glow-orb" />
      <div className="glow-orb-secondary" />
      
      <div className="landing-content">
        <h1 className="landing-title">Добро пожаловать</h1>
        <p className="landing-subtitle">
          Откройте для себя эксклюзивную коллекцию премиальных кроссовок.
        </p>
      </div>

      <div className="landing-actions">
        <button className="btn btn-primary" onClick={() => navigate('/signin')}>Войти</button>
        <button className="btn btn-secondary" onClick={() => navigate('/signup')}>Зарегистрироваться</button>
        <button className="btn btn-text" onClick={() => navigate('/home')}>Пропустить</button>
      </div>
    </div>
  );
};

export default Welcome;
