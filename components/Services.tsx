import React from 'react';
import { Sparkles, Smile, Search, PenTool, HeartPulse, Zap, Crown, Baby, Stethoscope, Anchor } from 'lucide-react';
import { ServiceItem } from '../types';

const servicesList: ServiceItem[] = [
  { id: '1', title: 'Limpieza Dental', icon: <Sparkles className="w-6 h-6" />, description: 'Profilaxis profunda para una salud bucal óptima.' },
  { id: '2', title: 'Caries', icon: <Search className="w-6 h-6" />, description: 'Detección temprana y restauración estética.' },
  { id: '3', title: 'Blanqueamiento', icon: <Zap className="w-6 h-6" />, description: 'Ilumina tu sonrisa con tecnología segura.' },
  { id: '4', title: 'Prótesis', icon: <Crown className="w-6 h-6" />, description: 'Rehabilitación funcional y estética.' },
  { id: '5', title: 'Endodoncia', icon: <HeartPulse className="w-6 h-6" />, description: 'Tratamiento de conducto sin dolor.' },
  { id: '6', title: 'Ortodoncia', icon: <Smile className="w-6 h-6" />, description: 'Alineación perfecta para tu sonrisa.' },
  { id: '7', title: 'Estética Dental', icon: <PenTool className="w-6 h-6" />, description: 'Diseño de sonrisa y carillas.' },
  { id: '8', title: 'Odontopediatría', icon: <Baby className="w-6 h-6" />, description: 'Cuidado especializado para niños.' },
  { id: '9', title: 'Cirugía', icon: <Stethoscope className="w-6 h-6" />, description: 'Procedimientos quirúrgicos avanzados.' },
  { id: '10', title: 'Implantes', icon: <Anchor className="w-6 h-6" />, description: 'La mejor solución para dientes perdidos.' },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 sm:py-20 bg-brand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tratamientos Especializados</h2>
          <div className="h-1 w-20 bg-brand-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Ofrecemos una gama completa de servicios odontológicos utilizando tecnología de vanguardia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesList.map((service) => (
            <div 
              key={service.id} 
              className="bg-white rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 mb-4 sm:mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;