import React from 'react';
import './App.css';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import BrandsSection from './components/BrandsSection';
import BannerSection from './components/BannerSection';
import DestacadosSection from './components/DestacadosSection';
import NewsletterSection from './components/NewsletterSection';
import ProductosSection from './components/ProductosSection';

function App() {
  return (
    <div className="app">
      <TopBar />
      <header className="header">
        <Navbar />
        <HeroSection />
      </header>
      <main>
        <FeaturesSection />
        <BrandsSection />
        <BannerSection />
        <DestacadosSection />
        <NewsletterSection />
        <ProductosSection />
      </main>
    </div>
  );
}

export default App;
