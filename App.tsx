
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CaseStudies from './components/CaseStudies';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans antialiased selection:bg-brand-200 selection:text-brand-900">
      <Navbar />
      <main>
        <Hero />
        <div className="relative z-10 bg-white shadow-[0_-20px_40px_rgba(0,0,0,0.1)] rounded-t-3xl sm:rounded-t-[3rem] border-t border-gray-100">
          <About />
          <Services />
          <CaseStudies />
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  );
};

export default App;
