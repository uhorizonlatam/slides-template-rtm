// src/components/KnowledgeLevelsSlide.jsx

import React from 'react';

const KnowledgeLevelsSlide = ({ title, subtitle, levels, footerNote, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-4">{title}</h2>
      </header>
      <div className="flex-grow flex flex-col justify-center items-center text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-8">{subtitle}</h3>
        
        {/* Contenedor relativo para la línea y la nota */}
        <div className="relative w-full">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 w-full">
            {/* Mapeamos el array de niveles para crear las tarjetas */}
            {levels.map((level, index) => (
              <div key={index} className={`flex flex-col items-center p-4 rounded-lg shadow-md ${index % 2 === 0 ? 'bg-blue-50' : 'bg-blue-100'}`}>
                <div className="bg-blue-700 text-white px-4 py-2 rounded-t-lg font-bold w-full">Nivel {level.number}</div>
                <h4 className="text-lg font-semibold text-gray-800 mt-2 mb-2 h-16 flex items-center">{level.title}</h4>
                <p className="text-gray-700 text-xs flex-grow">{level.description}</p>
              </div>
            ))}
          </div>

          {/* Línea visual y nota específica para los niveles 1 y 2 */}
          <div className="absolute -bottom-20 left-0 w-2/5">
            {/* La línea que conecta los dos primeros bloques */}
            <div className="relative mx-auto w-full border-t-2 border-blue-500 border-dashed">
              {/* Círculo al inicio de la línea */}
              <div className="absolute -left-1 -top-1.5 w-3 h-3 bg-blue-500 rounded-full"></div>
              {/* Círculo al final de la línea */}
              <div className="absolute -right-1 -top-1.5 w-3 h-3 bg-blue-500 rounded-full"></div>
            </div>
            <p className="text-sm text-gray-600 mt-2" dangerouslySetInnerHTML={{ __html: footerNote }}></p>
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

export default KnowledgeLevelsSlide;