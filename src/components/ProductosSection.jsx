import React, { useState } from 'react';
import './ProductosSection.css';
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const ProductosSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 3;

  const categories = [
    {
      id: 1,
      name: 'Heladeras',
      image: null
    },
    {
      id: 2,
      name: 'Cocinas',
      image: null
    },
    {
      id: 3,
      name: 'Microondas',
      image: null
    }
  ];

  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  return (
    <section className="productos-section">
      <div className="productos-container">
        <div className="productos-header">
          <div className="productos-title-group">
            <h2 className="productos-title">Nuestros productos</h2>
          </div>
          <div className="productos-buttons">
            <button className="ver-todo-btn">Ver todo</button>
            <button className="arrow-btn">
              <FaArrowRight />
            </button>
          </div>
        </div>

        <div className="categories-carousel">
          <button className="carousel-arrow prev" onClick={handlePrev}>
            <FaChevronLeft />
          </button>

          <div className="categories-grid">
            {categories.map((category) => (
              <div key={category.id} className="category-card">
                <div className="category-image">
                  <span className="image-placeholder">IMAGEN</span>
                </div>
                <div className="category-overlay">
                  <span className="category-name">{category.name}</span>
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

export default ProductosSection;

