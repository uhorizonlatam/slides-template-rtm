// src/components/TrainingSessionsSlide.jsx

import React from 'react';

const TrainingSessionsSlide = ({ title, columnA, columnB, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Columna A: Sesiones Generales */}
        <article className="flex flex-col">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{columnA.title}</h3>
          <p className="text-gray-700 text-base mb-4">{columnA.subtitle}</p>
          <div className="grid grid-cols-1 gap-4">
            {columnA.sessions.map((session, index) => (
              <div key={index} className="p-4 bg-blue-50 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">{session.title}</h4>
                <ul className="list-disc list-outside pl-6 text-gray-700 space-y-1 text-sm">
                  {session.points.map((point, pIndex) => (
                    <li key={pIndex}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
        
        {/* Columna B: Sesiones Específicas */}
        <aside className="flex flex-col">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{columnB.title}</h3>
          <p className="text-gray-700 text-base mb-4">{columnB.subtitle}</p>
          <div className="grid grid-cols-1 gap-4">
            {columnB.sessions.map((session, index) => (
              <div key={index} className="p-4 bg-blue-50 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">{session.title}</h4>
                <ul className="list-disc list-outside pl-6 text-gray-700 space-y-1 text-sm">
                  {session.points.map((point, pIndex) => (
                    <li key={pIndex}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>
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

export default TrainingSessionsSlide;