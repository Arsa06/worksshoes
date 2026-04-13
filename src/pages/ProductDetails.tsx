import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, ExternalLink } from 'lucide-react';
import { mockSneakers } from '../data/mockSneakers';
import './ProductDetails.css';

// Using the same static mock images mapping for aesthetics
const uploadedImages = [
  '/images/media__1776085986656.png',
  '/images/media__1776086035757.png',
  '/images/media__1776086054111.png',
  '/images/media__1776085300874.png'
];

const mockColors = ['#FFFFFF', '#000000', '#A0A5B5'];

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>(mockColors[0]);

  const product = mockSneakers.find(s => s.id === id);

  if (!product) {
    return (
      <div className="page-container center-content" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Товар не найден</p>
        <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{marginTop: 16}}>Назад</button>
      </div>
    );
  }

  // Consistent image assignment matching logic
  const imgIndex = parseInt(product.id) % uploadedImages.length;
  const imageSrc = uploadedImages[isNaN(imgIndex) ? 1 : imgIndex] || product.image;

  return (
    <div className="product-details-container">
      {/* Top Image Section */}
      <div className="product-image-section">
         <div className="product-nav-row">
           <button className="icon-btn-blur" onClick={() => navigate(-1)}>
             <ArrowLeft size={24} />
           </button>
         </div>
         <img 
            src={imageSrc} 
            alt={product.name} 
            className="product-hero-image"
            onError={(e) => { 
               if (e.currentTarget.dataset.failed) return;
               e.currentTarget.dataset.failed = 'true';
               e.currentTarget.src = product.image; 
            }}
         />
      </div>

      {/* Bottom Panel */}
      <div className="product-info-panel">
         <div className="panel-drag-handle" />
         
         <div className="product-title-row">
           <div>
             <h1 className="product-title">{product.name}</h1>
             <p className="product-category-text">{product.category}</p>
           </div>
           <div className="product-price-large">{product.price.toLocaleString('ru-RU')} ₸</div>
         </div>

         <div className="product-section">
           <h3 className="section-label">Описание</h3>
           <p className="product-description">{product.description}</p>
         </div>

         <div className="product-options-row">
           <div className="product-section">
             <h3 className="section-label">Размер</h3>
             <div className="size-selector">
               {(product.sizes || []).map(size => (
                 <button 
                   key={size} 
                   className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                   onClick={() => setSelectedSize(size)}
                 >
                   {size}
                 </button>
               ))}
             </div>
           </div>

           <div className="product-section">
             <h3 className="section-label">Цвет</h3>
             <div className="color-selector">
                {mockColors.map(color => (
                  <button 
                    key={color}
                    className={`color-btn ${selectedColor === color ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
             </div>
           </div>
         </div>

         <div className="product-actions">
            <button className="btn btn-whatsapp">
              <MessageCircle size={20} />
              Написать в WhatsApp
            </button>
            <button className="btn btn-secondary btn-instagram">
              <ExternalLink size={20} />
              Перейти в Instagram
            </button>
         </div>
      </div>
    </div>
  );
};

export default ProductDetails;
