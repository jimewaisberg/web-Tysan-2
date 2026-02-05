import React from 'react';
import './FeaturesSection.css';
import { IconBuilding, IconShield, IconTruck } from './FeatureIcons';

const FeaturesSection = () => {
  const features = [
    {
      icon: <IconBuilding />,
      title: 'Empresa con trayectoria',
      description: 'Más de 25 años respaldando cada compra.'
    },
    {
      icon: <IconTruck />,
      title: 'Logística propia',
      description: 'Con envíos a todo el país y seguimiento controlado.'
    },
    {
      icon: <IconShield />,
      title: 'Respaldo y garantía',
      description: 'Garantía oficial y atención post-venta personalizada.'
    }
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">
              {feature.icon}
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;

