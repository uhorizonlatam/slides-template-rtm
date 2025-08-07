// src/components/ThreeStepProcessSlide.jsx

import React from 'react';

const ThreeStepProcessSlide = ({ title, subtitle, steps, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow flex flex-col justify-center items-center text-center">
        <p className="text-gray-700 text-lg mb-10 max-w-3xl">
          {subtitle}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {/* Mapeamos el array de pasos para crear las tarjetas dinámicamente */}
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center p-6 bg-blue-50 rounded-lg shadow-md">
              <div className="w-16 h-16 flex items-center justify-center bg-blue-700 text-white rounded-full text-2xl font-bold mb-4">{step.number}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-gray-700 text-base">{step.description}</p>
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

export default ThreeStepProcessSlide;