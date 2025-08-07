// src/components/AgendaSlide.jsx

import React from 'react';

const AgendaSlide = ({ title, agendaItems, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow flex flex-col justify-center">
        {/* Usamos una lista ordenada <ol> para la agenda */}
        <ol className="list-decimal list-outside pl-6 text-gray-700 space-y-4 text-lg">
          {/* Mapeamos el array de items para crear la lista dinámicamente */}
          {agendaItems.map((item, index) => (
            <li key={index}>
              <span className="font-semibold text-blue-700">{item.topic}:</span> {item.description}
            </li>
          ))}
        </ol>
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

export default AgendaSlide;