import React, { useState } from 'react';
import './BrandsSection.css';
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const BrandsSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  
  const brands = [
    { name: 'Ariston', logo: 'ariston' },
    { name: 'LG', logo: 'lg' },
    { name: 'HP', logo: 'hp' },
    { name: 'Nespresso', logo: 'nespresso' },
    { name: 'Bosch', logo: 'bosch' },
    { name: 'Samsung', logo: 'samsung' },
  ];

  const totalPages = 3;

  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  return (
    <section className="brands-section" id="productos">
      <div className="brands-container">
        <div className="brands-header">
          <div className="brands-title-group">
            <h2 className="brands-title">Marcas</h2>
            <p className="brands-subtitle">Las marcas líderes del mercado, al servicio de tu hogar</p>
          </div>
          <div className="brands-buttons">
            <button className="ver-todo-btn">Ver todo</button>
            <button className="arrow-btn">
              <FaArrowRight />
            </button>
          </div>
        </div>

        <div className="brands-carousel">
          <button className="carousel-arrow prev" onClick={handlePrev}>
            <FaChevronLeft />
          </button>

          <div className="brands-grid">
            {brands.map((brand, index) => (
              <div key={index} className="brand-card">
                <div className="brand-logo">
                  <BrandLogo name={brand.logo} />
                </div>
                <span className="brand-name">{brand.name}</span>
              </div>
            ))}
          </div>

          <button className="carousel-arrow next" onClick={handleNext}>
            <FaChevronRight />
          </button>
        </div>

        <div className="carousel-dots">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${currentPage === index ? 'active' : ''}`}
              onClick={() => setCurrentPage(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Brand logo components
const BrandLogo = ({ name }) => {
  const logos = {
    ariston: (
      <div className="logo-ariston">
        <span className="ariston-circle">@</span>
        <span className="ariston-text">ARISTON</span>
      </div>
    ),
    lg: (
      <div className="logo-lg">
        <div className="lg-circle">
          <span className="lg-l">L</span>
          <span className="lg-g">G</span>
        </div>
        <span className="lg-text">LG</span>
      </div>
    ),
    hp: (
      <div className="logo-hp">
        <div className="hp-circle">
          <span>hp</span>
        </div>
      </div>
    ),
    nespresso: (
      <div className="logo-nespresso">
        <div className="nespresso-circle">
          <span>N</span>
        </div>
      </div>
    ),
    bosch: (
      <div className="logo-bosch">
        <span>BOSCH</span>
      </div>
    ),
    samsung: (
      <div className="logo-samsung">
        <span>SAMSUNG</span>
      </div>
    ),
  };

  return logos[name] || <span>{name}</span>;
};

export default BrandsSection;

