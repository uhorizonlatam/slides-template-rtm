// src/components/TeamSlide.jsx

import React from 'react';

const TeamSlide = ({ title, subtitle, members, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      <div className="flex-grow flex flex-col justify-center items-center text-center">
        <p className="text-gray-700 text-lg mb-10 max-w-3xl">
          {subtitle}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {/* Mapeamos el array de miembros para crear las tarjetas dinámicamente */}
          {members.map((member, index) => (
            <div key={index} className="flex flex-col items-center p-6 bg-blue-50 rounded-lg shadow-md">
              <img 
                src={member.photoSrc} 
                alt={`Foto de ${member.name}`}
                className="rounded-full w-24 h-24 object-cover mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
              <p className="text-blue-700 text-base mb-2">{member.role}</p>
              <p className="text-gray-700 text-sm">{member.bio}</p>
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

export default TeamSlide;