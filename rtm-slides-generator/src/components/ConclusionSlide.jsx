// src/components/ConclusionSlide.jsx

import React from 'react';

const ConclusionSlide = ({ title, keyPointsTitle, keyPoints, discussionTitle, discussionText, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-8">
        <article>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{keyPointsTitle}</h3>
          <ul className="list-disc list-outside pl-6 text-gray-700 space-y-3 text-lg">
            {/* Hacemos un map para renderizar los puntos clave dinámicamente */}
            {keyPoints.map((point, index) => (
              <li key={index}>
                <strong>{point.bold}</strong> {point.text}
              </li>
            ))}
          </ul>
        </article>
        <aside className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{discussionTitle}</h3>
          <p className="text-gray-700 text-lg">
            {discussionText}
          </p>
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

export default ConclusionSlide;