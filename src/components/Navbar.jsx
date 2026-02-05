import React, { useState } from 'react';
import './Navbar.css';
import { HiMenu, HiX } from 'react-icons/hi';

const PRODUCTS_URL =
  'https://listado.mercadolibre.com.ar/_CustId_8682999?item_id=MLA1170686031&category_id=MLA1579&seller_id=8682999&client=recoview-selleritems&recos_listing=true#origin=upp&component=sellerData&typeSeller=classic';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <a href="/">
            <span className="logo-text">TYSAN</span>
            <span className="logo-number">2</span>
          </a>
        </div>

        <button className="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <HiX /> : <HiMenu />}
        </button>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" className="nav-link active">Home</a></li>
          <li><a href="#quienes-somos" className="nav-link">Quienes Somos</a></li>
          <li>
            <a href={PRODUCTS_URL} className="nav-link" target="_blank" rel="noreferrer">
              Productos
            </a>
          </li>
          <li><a href="#contacto" className="nav-link contact-btn">Contacto</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

