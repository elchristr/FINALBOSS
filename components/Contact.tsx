import React from 'react';
import { MapPin, Clock, Phone, Mail, MessageCircle, Instagram, ExternalLink } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Contact Info & Hours */}
          <div className="space-y-8 sm:space-y-10">
            <div>
              <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4 sm:mb-6">Visítanos</h2>
              <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">
                Estamos ubicados en el corazón de Santo Domingo Este, listos para atenderte.
              </p>
            </div>

            {/* Location Card */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 font-serif">Dirección</h3>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">
                  Calle Club Rotario #60, Plaza Valpa Center 2do nivel.<br/>
                  Sto. Dgo., Rep. Dom.
                </p>
              </div>
            </div>

            {/* Hours Card */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 font-serif">Horario</h3>
                <div className="mt-1 space-y-1 text-sm sm:text-base">
                  <p className="text-gray-600 flex flex-col sm:flex-row sm:justify-between sm:w-48">
                    <span className="font-medium">Lunes - Viernes:</span>
                    <span>09:00am • 06:00pm</span>
                  </p>
                  <p className="text-gray-600 flex flex-col sm:flex-row sm:justify-between sm:w-48">
                    <span className="font-medium">Sábados:</span>
                    <span>09:00am • 04:00pm</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 font-serif">Contáctanos</h3>
                <div className="mt-1 space-y-3">
                  <a href="https://wa.me/18096107433?source_surface=23" className="flex items-center text-gray-600 hover:text-brand-600 text-sm sm:text-base transition-colors">
                    <MessageCircle size={16} className="mr-2 flex-shrink-0" /> +1 809 610 7433 (WhatsApp)
                  </a>
                  <a href="tel:+18096349719" className="flex items-center text-gray-600 hover:text-brand-600 text-sm sm:text-base transition-colors">
                    <Phone size={16} className="mr-2 flex-shrink-0" /> +1 809 634 9719
                  </a>
                  <a href="mailto:dra.lauravasquez9@gmail.com" className="flex items-center text-gray-600 hover:text-brand-600 text-sm sm:text-base break-all transition-colors">
                    <Mail size={16} className="mr-2 flex-shrink-0" /> dra.lauravasquez9@gmail.com
                  </a>
                  <a href="https://instagram.com/ArmoniDentalStudio" target="_blank" rel="noreferrer" className="flex items-center text-gray-600 hover:text-brand-600 text-sm sm:text-base transition-colors">
                    <Instagram size={16} className="mr-2 flex-shrink-0" /> @ArmoniDentalStudio
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Map Representation */}
          <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] bg-gray-200 rounded-2xl overflow-hidden shadow-lg border border-gray-100 group">
             <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.322646808482!2d-69.86231662494792!3d18.468964982613867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eaf87617314a321%3A0x9e0188840634944a!2sPlaza%20Valpa%20Center!5e0!3m2!1sen!2sdo!4v1710000000000!5m2!1sen!2sdo"
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Map to Armoni Dental Studio"
              className="opacity-90 group-hover:opacity-100 transition-opacity"
            ></iframe>
            
            {/* Overlay Button for Specific Link */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
               <a 
                href="https://maps.app.goo.gl/H1H5dbpkb857tJ6t9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="pointer-events-auto bg-white/90 hover:bg-white text-brand-900 px-6 py-3 rounded-full shadow-xl font-semibold flex items-center gap-2 transform transition-all hover:scale-105 border border-brand-100 backdrop-blur-sm"
               >
                 <MapPin className="text-brand-600" size={20} />
                 Ver ubicación exacta
                 <ExternalLink size={16} className="text-gray-400 ml-1" />
               </a>
            </div>

             <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur p-4 rounded-lg shadow-lg sm:max-w-xs border-l-4 border-brand-500">
              <p className="text-sm font-bold text-gray-900 font-serif">Armoni Dental Studio</p>
              <p className="text-xs text-gray-600">Plaza Valpa Center, 2do Nivel</p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;