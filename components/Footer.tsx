import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
        <div className="mb-4 md:mb-0 flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
          <img 
            src="https://i.postimg.cc/x836QmCK/Whats-App-Image-2025-11-01-at-23-18-31-59aa661b-removebg-preview.png" 
            alt="Armoni Dental Studio Logo" 
            className="h-14 w-auto bg-white rounded-full p-1" 
          />
          <div>
            <h3 className="font-serif text-2xl font-bold">ARMONI DENTAL STUDIO</h3>
            <p className="text-brand-200 text-sm mt-1">Dra. Laura Vásquez</p>
          </div>
        </div>
        
        <div className="text-brand-300 text-sm text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} Armoni Dental Studio. Todos los derechos reservados.</p>
          <p className="mt-1">Transformando vidas, una sonrisa a la vez.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;