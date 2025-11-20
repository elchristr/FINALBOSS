import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="sticky top-0 z-0 h-[100dvh] flex items-center justify-center bg-gray-50 overflow-hidden pt-20 pb-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
          alt="Dental Studio Environment"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="block text-brand-600 font-bold tracking-widest uppercase mb-4 animate-fade-in-up text-sm sm:text-base font-sans">
          Odontología Especializada
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
          <span className="text-brand-900">Armonizamos Sonrisas,</span><br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-400">
            Transformamos Vidas
          </span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 mb-10 font-normal px-2">
          En Armoni Dental Studio, buscamos el equilibrio perfecto entre estética, funcionalidad y bienestar integral.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 px-4 sm:px-0">
          <a 
            href="https://wa.me/18096107433?source_surface=23"
            target="_blank"
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-semibold rounded-full text-white bg-brand-600 hover:bg-brand-700 md:text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto"
          >
            Reservar Cita
            <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
          </a>
          <a 
            href="#services" 
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-brand-600 text-base font-semibold rounded-full text-brand-700 bg-transparent hover:bg-brand-50 md:text-lg transition-all w-full sm:w-auto"
          >
            Nuestros Servicios
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;