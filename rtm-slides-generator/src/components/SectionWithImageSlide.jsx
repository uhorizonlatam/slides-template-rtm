// src/components/SectionWithImageSlide.jsx

import React from 'react';

const SectionWithImageSlide = ({ title, paragraph, listItems, imgSrc, footerText, slideNumber, logoSrc }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        {/* Usamos el color de tu marca y un tamaño de fuente consistente */}
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow grid grid-cols-2 gap-8">
        <article className="flex flex-col">
          <p className="text-gray-700 text-lg mb-4">
            {paragraph}
          </p>
          {/* Mapeamos el array de listItems para crear la lista dinámicamente */}
          <ul className="list-disc list-outside pl-6 text-gray-700 space-y-2 text-lg">
            {listItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </article>
        <aside className="flex justify-center items-center bg-gray-100 rounded-lg overflow-hidden">
          <img 
            src={imgSrc} 
            alt="Imagen descriptiva de la sección" 
            className="object-cover h-full w-full"
          />
        </aside>
      </div>
      {/* Pie de página dinámico */}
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

export default SectionWithImageSlide;