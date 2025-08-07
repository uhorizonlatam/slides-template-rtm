// src/components/TimelineSlide.jsx

import React from 'react';

const TimelineSlide = ({ title, subtitle, milestones, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow flex flex-col justify-center items-center">
        <p className="text-gray-700 text-lg mb-10 max-w-3xl text-center">
          {subtitle}
        </p>
        <div className="relative w-full px-8">
          {/* Línea de tiempo central */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-300"></div>

          {/* Mapeamos los hitos para crear la línea de tiempo */}
          {milestones.map((milestone, index) => (
            <div key={index} className="flex items-center w-full mb-8 relative">
              {/* Determina si el hito va a la izquierda o a la derecha */}
              {index % 2 === 0 ? (
                <>
                  {/* Contenido Izquierda */}
                  <div className="w-1/2 pr-10 text-right">
                    <h3 className="text-xl font-semibold text-blue-700">{milestone.year}: {milestone.title}</h3>
                    <p className="text-gray-700 text-base">{milestone.description}</p>
                  </div>
                  {/* Círculo en la línea */}
                  <div className="w-6 h-6 bg-blue-700 rounded-full absolute left-1/2 transform -translate-x-1/2 border-4 border-white"></div>
                  <div className="w-1/2 pl-10"></div>
                </>
              ) : (
                <>
                  {/* Contenido Derecha */}
                  <div className="w-1/2 pr-10"></div>
                  <div className="w-6 h-6 bg-blue-700 rounded-full absolute left-1/2 transform -translate-x-1/2 border-4 border-white"></div>
                  <div className="w-1/2 pl-10 text-left">
                    <h3 className="text-xl font-semibold text-blue-700">{milestone.year}: {milestone.title}</h3>
                    <p className="text-gray-700 text-base">{milestone.description}</p>
                  </div>
                </>
              )}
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

export default TimelineSlide;