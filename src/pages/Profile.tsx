import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle, Heart, Settings, MessageCircle, ExternalLink, HelpCircle, LogOut, ChevronRight, Info } from 'lucide-react';
import './Profile.css';

const Profile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container profile-content">
      {/* Header */}
      <div className="profile-header">
        <h1 className="profile-title">Профиль</h1>
      </div>

      {/* User Info */}
      <div className="profile-user-card">
        <div className="avatar-placeholder">
          <UserCircle size={40} className="avatar-icon" />
        </div>
        <div className="user-info">
          <h2 className="user-name">Пользователь</h2>
          <p className="user-email">+7 (999) 000-00-00</p>
        </div>
      </div>

      {/* Menu List */}
      <div className="profile-menu-section">
        <div className="menu-group">
          <button className="menu-item" onClick={() => {}}>
            <div className="menu-item-left">
              <div className="menu-icon-box"><Heart size={18} /></div>
              <span>Избранное</span>
            </div>
            <ChevronRight size={18} className="menu-chevron" />
          </button>
          <button className="menu-item" onClick={() => {}}>
            <div className="menu-item-left">
              <div className="menu-icon-box"><Settings size={18} /></div>
              <span>Настройки</span>
            </div>
            <ChevronRight size={18} className="menu-chevron" />
          </button>
        </div>

        <div className="menu-group">
          <a href="#" className="menu-item">
            <div className="menu-item-left">
              <div className="menu-icon-box whatsapp-icon"><MessageCircle size={18} /></div>
              <span>WhatsApp</span>
            </div>
            <ChevronRight size={18} className="menu-chevron" />
          </a>
          <a href="#" className="menu-item">
            <div className="menu-item-left">
              <div className="menu-icon-box instagram-icon"><ExternalLink size={18} /></div>
              <span>Instagram</span>
            </div>
            <ChevronRight size={18} className="menu-chevron" />
          </a>
          <button className="menu-item" onClick={() => {}}>
            <div className="menu-item-left">
              <div className="menu-icon-box"><HelpCircle size={18} /></div>
              <span>Связаться с нами</span>
            </div>
            <ChevronRight size={18} className="menu-chevron" />
          </button>
          <button className="menu-item" onClick={() => {}}>
            <div className="menu-item-left">
              <div className="menu-icon-box"><Info size={18} /></div>
              <span>О магазине</span>
            </div>
            <ChevronRight size={18} className="menu-chevron" />
          </button>
        </div>
      </div>

      {/* Logout */}
      <div className="profile-logout-section">
        <button className="btn-logout" onClick={() => navigate('/signin')}>
          <LogOut size={20} />
          <span>Выйти</span>
        </button>
      </div>

      {/* Spacer for BottomNav */}
      <div style={{ height: '80px', flexShrink: 0 }} />
    </div>
  );
};

export default Profile;
