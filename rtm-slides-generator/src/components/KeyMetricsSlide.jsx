// src/components/KeyMetricsSlide.jsx

import React from 'react';

const KeyMetricsSlide = ({ title, subtitle, metrics, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow flex flex-col justify-center items-center text-center">
        <p className="text-gray-700 text-lg mb-8 max-w-3xl">
          {subtitle}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {/* Mapeamos el array de métricas para crear las tarjetas dinámicamente */}
          {metrics.map((metric, index) => (
            <div key={index} className="bg-blue-50 p-6 rounded-lg shadow-md">
              <p className="text-4xl font-bold text-blue-700 mb-2">{metric.value}</p>
              <p className="text-gray-700 text-base">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
      <footer className="mt-auto pt-4 flex justify-between items-center">
        <div className="flex items-center space-x-4 -ml-4">
          <img
            src={logoSrc}
            onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/100x30/ffffff/000000?text=Logo';}}
            alt="Logo de la empresa"
            className="h-9"
          />
          <p className="text-xs text-gray-400">{footerText}</p>
        </div>
        <p className="text-sm text-gray-400">{slideNumber}</p>
      </footer>
    </section>
  );
};

export default KeyMetricsSlide;