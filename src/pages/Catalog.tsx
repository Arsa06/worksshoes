import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Heart, SlidersHorizontal } from 'lucide-react';
import { mockSneakers, categories } from '../data/mockSneakers';
import './Catalog.css';

// Using dynamically generated urls for the uploaded sneakers to keep the aesthetic
const uploadedImages = [
  '/images/media__1776085986656.png',
  '/images/media__1776086035757.png',
  '/images/media__1776086054111.png',
  '/images/media__1776085300874.png'
];

const Catalog: React.FC = () => {
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState("Все");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSneakers = useMemo(() => {
    return mockSneakers.filter(sneaker => {
      const matchCat = activeCat === "Все" || sneaker.category === activeCat;
      const matchSearch = sneaker.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCat, searchQuery]);

  return (
    <div className="page-container catalog-content">
      {/* Header */}
      <div className="catalog-header">
        <h1 className="catalog-title">Каталог</h1>
        <button className="icon-btn-small">
          <SlidersHorizontal size={20} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-bar-container">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          className="search-input" 
          placeholder="Поиск кроссовок" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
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
      {filteredSneakers.length > 0 ? (
        <div className="product-grid">
          {filteredSneakers.map((sneaker, idx) => (
            <div className="product-card" key={sneaker.id} onClick={() => navigate(`/product/${sneaker.id}`)}>
              <div className="card-image-box">
                <button className="card-fav-btn"><Heart size={16} /></button>
                <img 
                  src={uploadedImages[idx % uploadedImages.length]} 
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
      ) : (
        <div className="empty-state">
           <p>Ничего не найдено</p>
        </div>
      )}

      {/* Spacer for BottomNav */}
      <div style={{ height: '80px', flexShrink: 0 }} />
    </div>
  );
};

export default Catalog;
