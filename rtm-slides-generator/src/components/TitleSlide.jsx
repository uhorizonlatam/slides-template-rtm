// src/components/TitleSlide.jsx

import React from 'react';

// Los 'props' (title, subtitle, etc.) harán que el componente sea dinámico.
const TitleSlide = ({ title, subtitle, date, logoSrc, imgSrc, tagline }) => {
  return (
    <section className="slide active-slide rounded-xl bg-blue-700"> {/* Usaremos active-slide para desarrollo inicial */}
      <div className="w-full h-full flex">
        {/* Columna Izquierda */}
        <div className="w-1/2 text-white flex flex-col py-8 pr-8 pl-16">
          <div className="flex-grow flex items-center">
            <div>
              <h1 className="text-3xl lg:text-4xl">{title}</h1>
              <p className="text-lg lg:text-xl mt-4 text-blue-200">{subtitle}</p>
              <p className="text-xs text-blue-200 mt-2">{date}</p>
            </div>
          </div>
          <div>
            <div className="flex items-end -ml-10">
              <img
                src={logoSrc}
                alt="Logo de la empresa"
                className="h-32"
              />
            </div>
          </div>
        </div>
        {/* Columna Derecha */}
        <div className="w-1/2 relative">
          <img src={imgSrc} alt="Imagen de fondo de la diapositiva" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 flex items-end justify-end p-6">
            <p className="text-white text-xl bg-black bg-opacity-40 p-3 rounded-md text-right"
               dangerouslySetInnerHTML={{ __html: tagline }} // Para usar <br>
            >
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TitleSlide;