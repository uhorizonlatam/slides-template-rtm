// src/components/UseCasesSlide.jsx

import React from 'react';

const UseCasesSlide = ({ title, columnA, columnB, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Columna A */}
        <article className="flex flex-col">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{columnA.title}</h3>
          <ul className="list-disc list-outside pl-6 text-gray-700 space-y-4 text-base">
            {columnA.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </article>
        
        {/* Columna B */}
        <aside className="flex flex-col">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{columnB.title}</h3>
          <ul className="list-disc list-outside pl-6 text-gray-700 space-y-4 text-base">
            {columnB.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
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

export default UseCasesSlide;