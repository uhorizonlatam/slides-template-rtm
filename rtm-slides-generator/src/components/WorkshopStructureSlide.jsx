// src/components/WorkshopStructureSlide.jsx

import React from 'react';

const WorkshopStructureSlide = ({ title, attendees, structure, legend, logoSrc, footerText, slideNumber }) => {
  return (
    <section className="slide active-slide flex-col px-10 pt-10 pb-2 bg-white rounded-xl">
      <header>
        <h2 className="text-3xl font-bold text-[#195ecd] mb-8">{title}</h2>
      </header>
      
      {/* Usamos 'items-stretch' para que ambas tarjetas tengan la misma altura */}
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        
        {/* Columna 1: Asistentes */}
        <article className="flex flex-col bg-gray-100 p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{attendees.title}</h3>
          <p className="text-gray-700 text-base mb-4">{attendees.format}</p>
          <ul className="list-disc list-outside pl-5 text-gray-700 space-y-2 text-base">
            {attendees.groups.map((group, index) => (
              <li key={index} className="pl-2">
                {group.name}
                {/* Cambiamos la lista anidada por divs con padding para quitar los bullets */}
                {group.roles && group.roles.length > 0 && (
                  <div className="pl-6 mt-1 space-y-1">
                    {group.roles.map((role, roleIndex) => (
                      <div key={roleIndex}>{role}</div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </article>
        
        {/* Columna 2: Estructura de Talleres */}
        <aside className="flex flex-col bg-gray-100 p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{structure.title}</h3>
          
          {/* Contenedor de la línea de tiempo con crecimiento flexible */}
          <div className="relative flex-grow w-full">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-blue-300"></div>
            
            {/* Usamos divs con margen para un espaciado consistente y predecible */}
            <div className="space-y-6">
              {structure.sessions.map((session, index) => (
                <div key={index} className="relative flex items-center">
                  <div className="w-1/2 pr-6 text-right">
                  <div className={`${session.color || 'bg-blue-600'} text-white rounded-md text-sm w-28 h-12 flex items-center justify-center ml-auto`} dangerouslySetInnerHTML={{ __html: session.tag }}></div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-gray-100"></div>
                  <div className="w-1/2 pl-6 text-left">
                    <p className="text-gray-700 text-sm" dangerouslySetInnerHTML={{ __html: session.description }}></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center space-x-4 mt-8">
            {legend.map((item, index) => (
              <div key={index} className={`${item.color} text-white px-4 py-2 rounded-md text-xs font-semibold`}>{item.text}</div>
            ))}
          </div>
        </aside>
      </div>

      <footer className="mt-auto pt-4 flex justify-between items-center">
        <div className="flex items-center space-x-4 -ml-4">
          <img src={logoSrc} onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/100x30/ffffff/000000?text=Logo';}} alt="Logo de la empresa" className="h-9"/>
          <p className="text-xs text-gray-400">{footerText}</p>
        </div>
        <p className="text-sm text-gray-400">{slideNumber}</p>
      </footer>
    </section>
  );
};

export default WorkshopStructureSlide;