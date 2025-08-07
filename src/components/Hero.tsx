import React from 'react';
import { ArrowDown, Rocket, TrendingUp } from 'lucide-react';

interface HeroProps {
  scrollY: number;
}

const Hero: React.FC<HeroProps> = ({ scrollY }) => {
  const parallaxOffset = scrollY * 0.5;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-purple-500 rounded-full animate-ping"></div>
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-pink-500 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 right-10 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div 
          className="transform transition-transform duration-1000"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        >
          {/* Panda Image Container */}
          <div className="mb-8 relative">
            <div className="relative inline-block group">
              {/* Holographic base glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
              
              {/* Tech scanning rings */}
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400/30 animate-ping"></div>
              <div className="absolute inset-4 rounded-full border border-purple-500/40 animate-ping" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute inset-8 rounded-full border border-pink-500/30 animate-ping" style={{ animationDelay: '1s' }}></div>
              
              {/* Rotating tech elements */}
              <div className="absolute inset-0 animate-spin-slow">
                <div className="absolute top-0 left-1/2 w-2 h-8 bg-gradient-to-b from-cyan-400 to-transparent rounded-full transform -translate-x-1/2"></div>
                <div className="absolute bottom-0 left-1/2 w-2 h-8 bg-gradient-to-t from-purple-500 to-transparent rounded-full transform -translate-x-1/2"></div>
                <div className="absolute left-0 top-1/2 w-8 h-2 bg-gradient-to-r from-pink-500 to-transparent rounded-full transform -translate-y-1/2"></div>
                <div className="absolute right-0 top-1/2 w-8 h-2 bg-gradient-to-l from-yellow-400 to-transparent rounded-full transform -translate-y-1/2"></div>
              </div>
              
              {/* Data streams */}
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div className="absolute top-1/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse opacity-60"></div>
                <div className="absolute top-2/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse opacity-40" style={{ animationDelay: '0.3s' }}></div>
                <div className="absolute top-3/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent animate-pulse opacity-50" style={{ animationDelay: '0.6s' }}></div>
              </div>
              
              <img 
                src="/panda 2.jpg" 
                alt="Helmet Panda Mascot" 
                className="relative z-10 w-64 h-64 md:w-80 md:h-80 object-cover rounded-full mx-auto border-4 border-gradient-to-r from-cyan-400 to-purple-500 shadow-2xl transform hover:scale-105 transition-all duration-500 animate-float group-hover:brightness-110 group-hover:contrast-110"
              />
              
              {/* Holographic overlay */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/10 via-transparent to-purple-500/10 animate-gradient-x opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Tech HUD elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Scanning line effect */}
              <div className="absolute inset-0 rounded-full overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan"></div>
              </div>
              
              {/* Glitch effect overlay */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-20 blur animate-glitch"></div>
            </div>
          </div>

          {/* Hero Text */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
            ROCKETPANDA TO THE MOON
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join the ultimate pump revolution! 🚀 Our helmet-wearing panda is ready to pump you to the moon and beyond with explosive gains.
          </p>

          {/* Contract Address */}
          <div className="mb-8">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 max-w-2xl mx-auto">
              <h3 className="text-lg font-bold text-cyan-400 mb-3">Contract Address</h3>
              <div className="flex items-center justify-between bg-gray-900/50 rounded-lg p-4 border border-gray-600/30">
                <code className="text-sm text-gray-300 font-mono break-all">
                  4bn4iyigDPBKvKtFUGMwxYFBQdJui2kL7XgXJaUvbonk
                </code>
                <button 
                  onClick={() => navigator.clipboard.writeText('4bn4iyigDPBKvKtFUGMwxYFBQdJui2kL7XgXJaUvbonk')}
                  className="ml-4 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 px-3 py-1 rounded text-sm transition-colors duration-200 flex-shrink-0"
                >
                  Copy
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Always verify the contract address before purchasing
              </p>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <ArrowDown className="mx-auto text-gray-400 hover:text-cyan-400 transition-colors duration-300 cursor-pointer" size={32} />
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-1/4 left-10 animate-float-delayed">
        <div className="w-16 h-16 border-2 border-cyan-400/30 rounded-full animate-spin-slow"></div>
      </div>
      <div className="absolute top-1/3 right-10 animate-float">
        <div className="w-12 h-12 border-2 border-purple-500/30 rounded-lg rotate-45 animate-pulse"></div>
      </div>
    </section>
  );
};

export default Hero;