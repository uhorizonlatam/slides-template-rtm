// src/components/QASlide.jsx

import React from 'react';

const QASlide = ({ title, mainText, secondaryText, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-blue-700 text-white rounded-xl">
      <div className="max-w-4xl mx-auto flex-grow flex items-center justify-center text-center">
        <div>
          <h2 className="text-5xl lg:text-6xl font-bold mb-8">{title}</h2>
          <p className="text-xl lg:text-2xl text-blue-200">
            {mainText}
          </p>
          <p className="text-lg text-blue-300 mt-4">
            {secondaryText}
          </p>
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
          <p className="text-xs text-blue-300">{footerText}</p>
        </div>
        <p className="text-sm text-blue-300">{slideNumber}</p>
      </footer>
    </section>
  );
};

export default QASlide;