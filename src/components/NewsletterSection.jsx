import React, { useState } from 'react';
import './NewsletterSection.css';
import { FiSend } from 'react-icons/fi';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribing:', email);
    setEmail('');
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-container">
        <div className="newsletter-image">
          <div className="newsletter-image-placeholder">
            <span>IMAGEN</span>
          </div>
        </div>
        
        <div className="newsletter-content">
          <h2 className="newsletter-title">
            Suscribite a nuestro<br />
            newsletter
          </h2>
          <p className="newsletter-subtitle">
            Recibe ofertas y promociones
          </p>
          
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <div className="input-container">
              <input
                type="email"
                placeholder="Ingresá tu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="submit-btn">
                <FiSend />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;

