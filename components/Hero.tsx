import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image & Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-tech-secondary/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-tech-primary/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-tech-accent/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="text-center px-4 max-w-5xl mx-auto z-10">
        <div className="inline-block mb-4 px-4 py-1 rounded-full border border-tech-primary/30 bg-tech-primary/10 text-tech-primary text-sm font-semibold tracking-wide animate-float">
          MARCH 15-16, 2025 • UNIVERSITY CAMPUS
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]">
          UNLEASH YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-primary via-blue-400 to-tech-secondary">POTENTIAL</span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 font-light">
          Join the ultimate tech showdown. Compete in <span className="text-white font-medium">10+ events</span>, showcase your skills, and win exciting prizes.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#events" 
            className="w-full sm:w-auto px-8 py-4 bg-tech-primary text-black font-tech font-bold text-lg rounded-none skew-x-[-10deg] hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(6,182,212,0.4)]"
          >
            <span className="block skew-x-[10deg]">EXPLORE EVENTS</span>
          </a>
          <a 
            href="#about"
            className="w-full sm:w-auto px-8 py-4 border border-white/20 text-white font-tech font-bold text-lg rounded-none skew-x-[-10deg] hover:bg-white/5 transition-all hover:border-white/50 active:scale-95"
          >
             <span className="block skew-x-[10deg]">LEARN MORE</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};

export default Hero;