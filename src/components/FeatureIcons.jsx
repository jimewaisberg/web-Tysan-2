import React from 'react';

const baseProps = {
  width: 42,
  height: 42,
  viewBox: '0 0 48 48',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
};

// Edificio con columnas y techo triangular
export const IconBuilding = (props) => (
  <svg {...baseProps} {...props}>
    {/* Techo triangular */}
    <path
      d="M24 6L6 18h36L24 6Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Línea base del techo */}
    <path
      d="M8 18h32"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Columnas */}
    <path
      d="M12 18v18M20 18v18M28 18v18M36 18v18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Base */}
    <path
      d="M6 36h36M6 40h36"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// Camión de envío con flecha
export const IconTruck = (props) => (
  <svg {...baseProps} {...props}>
    {/* Flecha encima */}
    <path
      d="M30 8h10M40 8l-4-4M40 8l-4 4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Cuerpo del camión */}
    <rect
      x="4"
      y="16"
      width="24"
      height="14"
      rx="1"
      stroke="currentColor"
      strokeWidth="2"
    />
    {/* Cabina */}
    <path
      d="M28 20h8l6 6v4H28V20Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Ruedas */}
    <circle cx="12" cy="32" r="3" stroke="currentColor" strokeWidth="2" />
    <circle cx="36" cy="32" r="3" stroke="currentColor" strokeWidth="2" />
    {/* Líneas de conexión */}
    <path
      d="M4 30h5M15 30h13M39 30h5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// Teléfono/auricular con círculo y cruz (soporte/garantía)
export const IconShield = (props) => (
  <svg {...baseProps} {...props}>
    {/* Auricular de teléfono */}
    <path
      d="M8 14c0-2 2-4 4-4h2c1 0 2 1 2 2v4c0 1-1 2-2 2h-2c-1 0-2 1-2 2v6c0 1 1 2 2 2h2c1 0 2 1 2 2v4c0 1-1 2-2 2h-2c-2 0-4-2-4-4V14Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Círculo con + */}
    <circle cx="34" cy="16" r="10" stroke="currentColor" strokeWidth="2" />
    <path
      d="M34 11v10M29 16h10"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
