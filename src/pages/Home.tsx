import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Heart, ArrowRight } from 'lucide-react';
import { mockSneakers } from '../data/mockSneakers';
import './Home.css';

// Using dynamically generated urls for the uploaded 3 sneakers
const uploadedImages = [
  '/images/media__1776085986656.png',
  '/images/media__1776086035757.png',
  '/images/media__1776086054111.png'
];

const categories = ["Все", "Бег", "Повседневные", "Теннис", "Баскетбол"];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState("Все");
  const [showNotifs, setShowNotifs] = useState(false);

  // Get featured sneaker and subsequent grid items
  const featured = mockSneakers.find(s => s.featured) || mockSneakers[0];
  
  const gridSneakers = useMemo(() => {
    return mockSneakers.filter(s => {
      if (s.id === featured.id) return false;
      if (activeCat === "Все") return true;
      return s.category === activeCat;
    }).slice(0, 4);
  }, [activeCat, featured]);

  return (
    <div className="page-container home-content">
      {/* Header */}
      <div className="home-header">
        <div className="home-brand">
          <span className="brand-dot" />
          <span className="brand-text">Sneaker Store</span>
        </div>
        <div className="header-actions">
          <button className="icon-btn-small" onClick={() => navigate('/catalog')}>
            <Search size={20} />
          </button>
          <div style={{ position: 'relative' }}>
            <button className="icon-btn-small" onClick={() => setShowNotifs(!showNotifs)}>
              <Bell size={20} />
              <span className="badge-dot" />
            </button>
            {showNotifs && (
              <div className="notif-dropdown">
                Уведомлений пока нет
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <div className="section-title-row">
        <h2 className="section-title">Новая коллекция</h2>
      </div>

      <div className="featured-card" onClick={() => navigate(`/product/${featured.id}`)}>
        <div className="featured-bg-glow" />
        <div className="featured-content">
          <div className="featured-badge">Топ новинка</div>
          <img 
            src={uploadedImages[0]} 
            alt={featured.name} 
            className="featured-image"
            onError={(e) => { 
              if (e.currentTarget.dataset.failed) return;
              e.currentTarget.dataset.failed = 'true';
              e.currentTarget.src = featured.image; 
            }}
          />
          <div className="featured-info">
            <h3 className="featured-name">{featured.name}</h3>
            <p className="featured-cat">{featured.category}</p>
            <div className="featured-price-row">
              <span className="featured-price">{featured.price.toLocaleString('ru-RU')} ₸</span>
              <button className="icon-btn-arrow"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="categories-scroll">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`cat-chip ${activeCat === cat ? 'active' : ''}`}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {gridSneakers.map((sneaker, idx) => (
          <div className="product-card" key={sneaker.id} onClick={() => navigate(`/product/${sneaker.id}`)}>
            <div className="card-image-box">
               <button className="card-fav-btn"><Heart size={16} /></button>
               <img 
                 src={uploadedImages[(idx % 2) + 1] || uploadedImages[1]} 
                 alt={sneaker.name} 
                 className="card-image"
                 onError={(e) => { 
                   if (e.currentTarget.dataset.failed) return;
                   e.currentTarget.dataset.failed = 'true';
                   e.currentTarget.src = sneaker.image; 
                 }}
               />
            </div>
            <div className="card-info">
              <h4 className="card-name">{sneaker.name}</h4>
              <p className="card-price">{sneaker.price.toLocaleString('ru-RU')} ₸</p>
            </div>
          </div>
        ))}
      </div>

      {/* Spacer for bottom nav */}
      <div style={{ height: '80px', flexShrink: 0 }} />
    </div>
  );
};

export default Home;
