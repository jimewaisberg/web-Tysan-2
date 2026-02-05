import React from 'react';
import './BannerSection.css';
import ImageWithFallback from './ImageWithFallback';

const BannerSection = () => {
  return (
    <section className="banner-section">
      <div className="banner-container">
        <div className="banner-left">
          <h2 className="banner-title">
            Productos nuevos, originales y<br />
            con garantía oficial
          </h2>
          <p className="banner-subtitle">
            Elegí comprar con respaldo y seguridad
          </p>
          <div className="banner-pattern" aria-hidden="true" />
        </div>
        
        <div className="banner-right">
          <ImageWithFallback
            className="banner-image"
            src="/images/banner-products.jpg"
            alt="Productos originales"
            placeholderText="IMAGEN"
          />
        </div>
      </div>
    </section>
  );
};

export default BannerSection;

