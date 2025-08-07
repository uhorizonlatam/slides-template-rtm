// src/components/ChartAnalysisSlide.jsx

import React from 'react';

const ChartAnalysisSlide = ({ title, chartSrc, analysisTitle, analysisText, analysisPoints, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Área para el Gráfico */}
        <div className="flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden border border-gray-300 p-4">
          <img 
            src={chartSrc} 
            alt="Gráfico de análisis de datos" 
            className="max-w-full h-auto"
          />
        </div>
        
        {/* Bloque de Análisis */}
        <article className="flex flex-col">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{analysisTitle}</h3>
          <p className="text-gray-700 text-base mb-4">
            {analysisText}
          </p>
          <ul className="list-disc list-outside pl-6 text-gray-700 space-y-2 text-base">
            {analysisPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </article>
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

export default ChartAnalysisSlide;