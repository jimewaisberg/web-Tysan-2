import React from 'react';
import './TopBar.css';

const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="top-bar-container">
        <div className="contact-info">
          <a href="mailto:info@tysan2.com.ar" className="contact-item">info@tysan2.com.ar</a>
          <a href="tel:+541152496555" className="contact-item">Contacto (011) 15 5249&nbsp;&nbsp;6555</a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;

