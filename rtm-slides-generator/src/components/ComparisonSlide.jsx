// src/components/ComparisonSlide.jsx

import React from 'react';

const ComparisonSlide = ({ title, subtitle, columnA, columnB, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow flex flex-col justify-center items-center text-center">
        <p className="text-gray-700 text-lg mb-10 max-w-3xl">
          {subtitle}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Columna 1: renderizada con los datos de columnA */}
          <div className="flex flex-col p-6 bg-blue-50 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">{columnA.title}</h3>
            <ul className="list-disc list-outside pl-6 text-gray-700 space-y-2 text-base text-left">
              {columnA.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>
          {/* Columna 2: renderizada con los datos de columnB */}
          <div className="flex flex-col p-6 bg-green-50 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">{columnB.title}</h3>
            <ul className="list-disc list-outside pl-6 text-gray-700 space-y-2 text-base text-left">
              {columnB.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>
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

export default ComparisonSlide;