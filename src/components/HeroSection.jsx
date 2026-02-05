import React, { useEffect, useMemo, useState } from 'react';
import './HeroSection.css';
import ImageWithFallback from './ImageWithFallback';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = useMemo(
    () => [
      {
        key: 'home-main',
        image: '/images/Familia - Slide home 1.png',
        fallbackImage: '/images/sliderhome1.png',
        title: 'Tecnología para tu hogar,',
        titleLine2: 'con la seguridad de siempre',
        subtitle: 'Más de 25 años ofreciendo servicios en tecnología',
      },
      {
        key: 'home-showroom',
        image: '/images/Showroom Tysan - Slide 2.png',
        title: 'Vení a visitar nuestro showroom',
        titleLine2: '',
        subtitle: 'Te esperamos para que conozcas nuestros productos y asesorarte personalmente',
      },
      {
        key: 'home-client',
        image: '/images/Cliente - Slide home 2.jpg',
        title: 'Estamos para ayudarte',
        titleLine2: '',
        subtitle: 'Atención humana, clara y cercana antes, durante y después de tu compra.',
      },
    ],
    []
  );

  const totalSlides = slides.length;

  // Auto-advance cada 6 segundos
  useEffect(() => {
    const id = window.setInterval(() => {
      changeSlide((currentSlide + 1) % totalSlides);
    }, 6000);
    return () => window.clearInterval(id);
  }, [currentSlide, totalSlides]);

  const changeSlide = (newIndex) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(newIndex);
      setTimeout(() => setIsTransitioning(false), 800);
    }, 400);
  };

  const slide = slides[currentSlide];

  return (
    <section className="hero-section" id="home">
      <div className={`hero-background ${isTransitioning ? 'fading' : ''}`}>
        <ImageWithFallback
          key={slide?.key}
          className="hero-image"
          src={slide?.image}
          fallbackSrc={slide?.fallbackImage}
          alt="Hero"
          placeholderText="IMAGEN"
        />
      </div>
      
      <div className="hero-overlay"></div>
      
      <div className={`hero-content ${isTransitioning ? 'fading' : ''}`}>
        <h1 className="hero-title">
          {slide?.title}
          {slide?.titleLine2 && <><br />{slide.titleLine2}</>}
        </h1>
        <p className="hero-subtitle">{slide?.subtitle}</p>
      </div>

      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${currentSlide === index ? 'active' : ''}`}
            onClick={() => changeSlide(index)}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
