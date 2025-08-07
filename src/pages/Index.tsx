// src/pages/Index.tsx
import React, { useState } from 'react';
import BrandAnimation from '@/components/BrandAnimation';
import LoginSection from '@/components/LoginSection';
import SignupSection from '@/components/SignupSection';

const Index = () => {
  const [isSignup, setIsSignup] = useState(false); // 👉 pour basculer

  return (
    <div className="min-h-screen bg-gradient-to-br  flex relative ">
      <div className=""></div>

      {/* Left: Animation */}
      <div className="flex-1 relative overflow-hidden">
        <BrandAnimation />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/70 pointer-events-none"></div>
      </div>

      {/* Right: Login or Signup */}
      <div className="flex-1 max-w-2xl relative">
        {isSignup ? (
          <SignupSection switchToLogin={() => setIsSignup(false)} />
        ) : (
          <LoginSection switchToSignup={() => setIsSignup(true)} />
        )}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent pointer-events-none"></div>

      </div>

      {/* Background FX */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/8 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-red-500/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-3/4 left-1/3 w-48 h-48 bg-red-700/6 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="absolute inset-0 bg-radial-gradient-vignette pointer-events-none"></div>
    </div>
  );
};

export default Index;
