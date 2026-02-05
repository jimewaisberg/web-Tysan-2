import React, { useState } from 'react';
import './DestacadosSection.css';
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const DestacadosSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 3;

  const products = [
    {
      id: 1,
      name: 'Smart TV de 75" Samsung Neo QLED 4K QN75QN85AAG con pantalla QLED 4K',
      price: '$7.999.999',
      installments: '6 cuotas de $1.811.466,44',
      brand: 'SAMSUNG',
      tag: 'Neo QLED'
    },
    {
      id: 2,
      name: 'Horno Microondas Ariston Empotrable Md 554 lx 31litros',
      price: '$1.999.999',
      installments: '6 cuotas de $452.866,44',
      brand: 'ARISTON'
    },
    {
      id: 3,
      name: 'Cafetera Nespresso Creatista Plus J520 Color Metallic Color Stainless steel',
      price: '$1.999.999',
      installments: '6 cuotas de $452.866,44',
      brand: 'NESPRESSO'
    }
  ];

  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  return (
    <section className="destacados-section">
      <div className="destacados-container">
        <div className="destacados-header">
          <div className="destacados-title-group">
            <h2 className="destacados-title">Destacados</h2>
            <p className="destacados-subtitle">Una selección de electrodomésticos y productos de tecnología</p>
          </div>
          <div className="destacados-buttons">
            <button className="ver-todo-btn">Ver todo</button>
            <button className="arrow-btn">
              <FaArrowRight />
            </button>
          </div>
        </div>

        <div className="products-carousel">
          <button className="carousel-arrow prev" onClick={handlePrev}>
            <FaChevronLeft />
          </button>

          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <span className="image-placeholder">IMAGEN</span>
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">{product.price}</p>
                  <p className="product-installments">{product.installments}</p>
                </div>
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

export default DestacadosSection;

