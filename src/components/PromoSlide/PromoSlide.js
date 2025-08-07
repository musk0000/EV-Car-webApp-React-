import React from 'react';
import './PromoSlide.css';

const PromoSlide = ({ title, description, image, buttonLabel }) => {
  return (
    <div className="promo-slide" style={{ backgroundImage: `url(${image})` }}>
      <div className="promo-overlay">
        <div className="promo-content">
          <h1 className="promo-title">{title}</h1>
          <p className="promo-desc">{description}</p>
          <button className="promo-button">{buttonLabel}</button>
        </div>
      </div>
    </div>
  );
};

export default PromoSlide;
