// src/components/AIConceptsSlide.jsx

import React from 'react';

const AIConceptsSlide = ({ title, column1, column2, column3, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Columna 1 */}
        <article className="flex flex-col">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{column1.title}</h3>
          <ul className="list-disc list-outside pl-6 text-gray-700 space-y-2 text-base">
            <li>{column1.intro}</li>
            <ul className="list-none ml-4 space-y-2 mt-2">
              {column1.points.map((point, index) => (
                <li key={index}>
                  <img src={point.iconSrc} alt="Icono" className="inline-block mr-2 w-8 h-8"/>
                  {point.text}
                </li>
              ))}
            </ul>
          </ul>
        </article>
        
        {/* Columna 2 */}
        <article className="flex flex-col">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{column2.title}</h3>
          <ul className="list-disc list-outside pl-6 text-gray-700 space-y-2 text-base">
            {column2.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </article>
        
        {/* Columna 3 */}
        <aside className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg shadow-inner">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{column3.title}</h3>
          <ul className="list-disc list-outside pl-6 text-gray-700 space-y-2 text-base mb-4">
            {column3.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
          <img src={column3.imgSrc} alt="Imagen conceptual" className="max-w-full h-auto"/>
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

export default AIConceptsSlide;