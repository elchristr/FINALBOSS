import React from 'react';
import { Quote } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Image Section */}
          <div className="relative mb-12 lg:mb-0">
            <div className="absolute top-0 left-0 -translate-x-6 -translate-y-6 w-24 h-24 bg-brand-100 rounded-full z-0 opacity-50 hidden sm:block"></div>
            <div className="absolute bottom-0 right-0 translate-x-6 translate-y-6 w-32 h-32 bg-brand-50 rounded-full z-0 opacity-50 hidden sm:block"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white z-10 aspect-[4/5] sm:aspect-square lg:aspect-auto">
              <img 
                src="https://i.postimg.cc/hjGwppPN/Whats-App-Image-2025-11-10-at-12-33-16-11869418.jpg" 
                alt="Dra. Laura Vásquez"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content Section */}
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-700 mb-4">
              Especialista
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Dra. Laura Vásquez</h2>
            <p className="text-brand-600 font-medium text-lg mb-6">Directora Clínica & Odontóloga Especializada</p>
            
            <div className="space-y-6 text-gray-600 leading-relaxed text-sm sm:text-base">
              <p>
                Con estudios avanzados en <strong className="text-gray-900">ortodoncia y ortopedia maxilar</strong>, y actualmente en formación continua en <strong className="text-gray-900">armonización orofacial</strong>.
              </p>
              
              <div className="relative pl-8 border-l-4 border-brand-200 italic bg-gray-50 p-6 rounded-r-lg">
                <Quote className="absolute top-4 left-2 text-brand-300 w-6 h-6 opacity-25 -ml-8" />
                <p className="text-gray-800">
                  "Desde el primer día entendí que la odontología no trata solo de alinear dientes, sino de armonizar sonrisas y transformar vidas."
                </p>
              </div>

              <p>
                Cada tratamiento que realizo busca equilibrio, estética y funcionalidad, porque creo firmemente que una sonrisa armoniosa refleja bienestar integral. Me apasiona acompañar a mis pacientes en este viaje de transformación, donde la ciencia y la belleza se encuentran.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="px-3 py-2 sm:px-4 sm:py-2 bg-gray-100 text-gray-700 rounded-md text-xs sm:text-sm font-medium">Ortodoncia</span>
              <span className="px-3 py-2 sm:px-4 sm:py-2 bg-gray-100 text-gray-700 rounded-md text-xs sm:text-sm font-medium">Ortopedia Maxilar</span>
              <span className="px-3 py-2 sm:px-4 sm:py-2 bg-gray-100 text-gray-700 rounded-md text-xs sm:text-sm font-medium">Armonización Orofacial</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;