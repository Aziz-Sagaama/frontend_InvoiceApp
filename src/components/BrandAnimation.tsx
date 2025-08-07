
import React, { useState, useEffect } from 'react';

const BrandAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(true);
  const [showBrand, setShowBrand] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);

  useEffect(() => {
    // Netflix-style animation sequence
    const timer1 = setTimeout(() => setShowBrand(true), 800);
    const timer2 = setTimeout(() => setShowSubtitle(true), 1500);
    const timer3 = setTimeout(() => setIsAnimating(false), 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="flex items-center justify-center h-full relative overflow-hidden">
      {/* Dynamic background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 via-black to-gray-900/90"></div>
      
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-500/40 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-red-500/20 rotate-45 animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/3 w-24 h-24 border border-red-600/30 rotate-12 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/6 w-16 h-16 border border-red-400/25 -rotate-12 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main brand container */}
      <div className="relative z-10 text-center">
        {/* Netflix-style loading animation */}
        {isAnimating && (
          <div className="mb-12">
            <div className="flex justify-center space-x-2">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-3 h-3 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        )}

        {/* Brand name with Netflix-style reveal animation */}
        <div className={`transition-all duration-1500 ${showBrand ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-8'}`}>
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-6 relative">
            <span className="inline-block">
              <span className="text-white">I</span>
              <span className="text-red-600 drop-shadow-2xl">N</span>
              <span className="text-white">VOCE</span>
            </span>
            
            {/* Multiple glow effects for Netflix-style impact */}
            <div className="absolute -inset-6 bg-red-600/30 blur-2xl rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute -inset-4 bg-red-500/20 blur-xl rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute -inset-2 bg-red-400/15 blur-lg rounded-full opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
          </h1>
          
          {/* Animated subtitle */}
          <div className={`transition-all duration-1000 delay-700 ${showSubtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide">
              Votre plateforme de facturation
            </p>
            <p className="text-lg text-gray-400 mt-2 font-light">
              Moderne • Élégante • Professionnelle
            </p>
          </div>
        </div>

        {/* Netflix-style progress bar */}
        {isAnimating && (
          <div className="mt-12 w-80 mx-auto">
            <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-red-600 via-red-500 to-red-400 rounded-full animate-pulse transform origin-left scale-x-100 transition-transform duration-3000"></div>
            </div>
            <p className="text-gray-500 text-sm mt-3 animate-pulse">Chargement de votre espace...</p>
          </div>
        )}

        {/* Elegant decorative elements */}
        <div className={`mt-16 transition-all duration-1000 delay-1000 ${showSubtitle ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex justify-center items-center space-x-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-red-500"></div>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-red-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandAnimation;
