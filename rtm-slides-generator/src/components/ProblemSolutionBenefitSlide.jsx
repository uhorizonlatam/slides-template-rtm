// src/components/ProblemSolutionBenefitSlide.jsx

import React from 'react';

const ProblemSolutionBenefitSlide = ({ title, problem, solution, benefits, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sección Problema */}
        <div className="flex flex-col p-6 bg-red-50 rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold text-red-700 mb-4">{problem.title}</h3>
          <p className="text-gray-700 text-base">
            {problem.text}
          </p>
        </div>
        {/* Sección Solución */}
        <div className="flex flex-col p-6 bg-blue-50 rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold text-blue-700 mb-4">{solution.title}</h3>
          <p className="text-gray-700 text-base">
            {solution.text}
          </p>
        </div>
        {/* Sección Beneficios */}
        <div className="flex flex-col p-6 bg-green-50 rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold text-green-700 mb-4">{benefits.title}</h3>
          <ul className="list-disc list-outside pl-6 text-gray-700 space-y-2 text-base">
            {benefits.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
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

export default ProblemSolutionBenefitSlide;