// src/components/PhasesSlide.jsx

import React from 'react';

const PhasesSlide = ({ title, subtitle, phases, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow flex flex-col justify-center items-center text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-8">{subtitle}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {/* Mapeamos el array de fases para crear las columnas */}
          {phases.map((phase, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className={`text-white px-6 py-2 rounded-lg mb-4 ${phase.color || 'bg-blue-700'}`}>
                {phase.duration}
              </div>
              <div className="p-6 bg-blue-50 rounded-lg shadow-md text-left w-full h-full">
                <h4 className="text-xl font-semibold text-gray-800 mb-2">{phase.title}</h4>
                <p className="text-gray-700 text-sm mb-4">
                  <strong>Objetivo:</strong> {phase.objective}
                </p>
                <ul className="list-disc list-outside pl-6 text-gray-700 space-y-1 text-sm">
                  {phase.activities.map((activity, actIndex) => (
                    <li key={actIndex}>{activity}</li>
                  ))}
                </ul>
              </div>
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

export default PhasesSlide;