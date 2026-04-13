import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="bottom-nav">
      <button className={`nav-item ${isActive('/home') ? 'active' : ''}`} onClick={() => navigate('/home')}>
        <Home size={24} />
        <span>Главная</span>
      </button>
      <button className={`nav-item ${isActive('/catalog') ? 'active' : ''}`} onClick={() => navigate('/catalog')}>
        <LayoutGrid size={24} />
        <span>Каталог</span>
      </button>
      <button className={`nav-item ${isActive('/profile') ? 'active' : ''}`} onClick={() => navigate('/profile')}>
        <User size={24} />
        <span>Профиль</span>
      </button>
    </div>
  );
};

export default BottomNav;
