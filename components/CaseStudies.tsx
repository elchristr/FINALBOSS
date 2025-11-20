
import React, { useRef, useState, useEffect } from 'react';
import { Star, ArrowRight, MousePointer2 } from 'lucide-react';

interface CaseStudy {
  id: number;
  url: string;
  title: string;
  category: string;
}

const cases: CaseStudy[] = [
  { id: 1, url: 'https://i.postimg.cc/tgqd3qhD/armonidentalstudio-1738717578-3560943600243918303-65233140617.jpg', title: 'Diseño de Sonrisa', category: 'Estética' },
  { id: 2, url: 'https://i.postimg.cc/pTyDSsc9/armonidentalstudio-1743634800-3602192636243064247-65233140617.jpg', title: 'Blanqueamiento', category: 'Estética' },
  { id: 3, url: 'https://i.postimg.cc/zB3nQx2p/armonidentalstudio-1747087800-3631158327387866781-65233140617.jpg', title: 'Restauración Completa', category: 'Rehabilitación' },
  { id: 4, url: 'https://i.postimg.cc/XJhw69t1/armonidentalstudio-1748991600-3647128546515525585-65233140617.jpg', title: 'Alineación Dental', category: 'Ortodoncia' },
  { id: 5, url: 'https://i.postimg.cc/Y9V1BQTn/armonidentalstudio-1754949600-3697108146464832694-65233140617.jpg', title: 'Carillas de Porcelana', category: 'Estética' },
  { id: 6, url: 'https://i.postimg.cc/sX8pC5tj/armonidentalstudio-1757112422-3715250735987810648-65233140617.jpg', title: 'Implante Dental', category: 'Implantología' },
  { id: 7, url: 'https://i.postimg.cc/XqC9jpbS/armonidentalstudio-1757718169-3720332110780643245-65233140617.jpg', title: 'Armonización Facial', category: 'Estética' },
  { id: 8, url: 'https://i.postimg.cc/D0X1v8TW/armonidentalstudio-1760742000-3745697895136835353-65233140617.jpg', title: 'Salud Gingival', category: 'Periodoncia' },
];

// Duplicate cases to create the infinite loop effect
const infiniteCases = [...cases, ...cases];

const CaseStudies: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll logic with Infinite Loop Reset
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollSpeed = 1; // Pixels per tick
    
    const interval = setInterval(() => {
      if (!isDragging && !isPaused) {
        // If we've scrolled past half the content (the end of the original set), 
        // reset to 0 immediately to create the loop illusion.
        // We use a small buffer (-10) to ensure we don't see the snap.
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        } else {
          container.scrollLeft += scrollSpeed;
        }
      }
    }, 20);

    return () => clearInterval(interval);
  }, [isDragging, isPaused]);

  // Handle manual scroll to check for loop boundary
  // This ensures that if the user drags past the loop point, it resets too
  const checkScrollLoop = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    if (container.scrollLeft >= container.scrollWidth / 2) {
      container.scrollLeft = 0;
    }
  };

  // Mouse Drag Logic
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollContainerRef.current?.offsetLeft || 0));
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setIsPaused(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollContainerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2; // Drag multiplier
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeft - walk;
      checkScrollLoop(); // Check loop during drag
    }
  };

  return (
    <section id="results" className="py-20 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 flex flex-col sm:flex-row justify-between items-end">
        <div className="text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-700 mb-3">
            <Star size={14} className="fill-brand-500 text-brand-500" />
            <span>Resultados Reales</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">
            Galería de Sonrisas
          </h2>
          <p className="mt-3 text-gray-600 max-w-xl">
            Descubre cómo hemos transformado la vida de nuestros pacientes a través de sonrisas saludables y estéticas.
          </p>
        </div>
        
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400 mt-4 sm:mt-0">
          <MousePointer2 size={16} />
          <span>Desliza para ver más</span>
          <ArrowRight size={16} />
        </div>
      </div>

      {/* Slider Container */}
      <div 
        className="relative w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={handleMouseLeave}
      >
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-12 px-4 sm:px-6 lg:px-8 scrollbar-hide cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} // Hide scrollbar for FF/IE
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          // Use onScroll to handle swipe gestures on mobile causing loop reset
          onScroll={checkScrollLoop}
        >
          {infiniteCases.map((item, index) => (
            <div 
              // Using index in key because IDs are duplicated
              key={`${item.id}-${index}`} 
              className="relative flex-none w-72 sm:w-80 md:w-96 aspect-[4/5] rounded-2xl overflow-hidden shadow-lg group select-none"
            >
              <img 
                src={item.url} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 pointer-events-none" 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-brand-300 text-xs font-bold tracking-wider uppercase mb-1">
                  {item.category}
                </p>
                <h3 className="text-white font-serif text-xl font-bold">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Mobile Hint */}
      <div className="sm:hidden text-center text-xs text-gray-400 -mt-6 mb-8 animate-pulse">
        Desliza para explorar &rarr;
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
      `}</style>
    </section>
  );
};

export default CaseStudies;
