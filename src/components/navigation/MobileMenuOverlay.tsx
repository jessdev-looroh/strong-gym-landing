import { useState, useEffect } from 'react';

export const MobileMenuOverlay = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed items-center box-border caret-transparent hidden justify-center pointer-events-none z-[9999] inset-[0%] md:flex">
      <div 
        className="bg-red-400 box-border caret-transparent h-2.5 min-h-0 min-w-0 w-2.5 rounded-[50%] md:min-h-[auto] md:min-w-[auto] transition-transform duration-100 ease-out"
        style={{
          transform: `translate(${mousePosition.x - window.innerWidth / 2}px, ${mousePosition.y - window.innerHeight / 2}px)`
        }}
      ></div>
      <div 
        className="absolute text-red-400 box-border caret-transparent h-10 w-10 rounded-[50%] border-2 border-solid border-white transition-transform duration-100 ease-out"
        style={{
          transform: `translate(${mousePosition.x - window.innerWidth / 2}px, ${mousePosition.y - window.innerHeight / 2}px)`
        }}
      ></div>
    </div>
  );
};
