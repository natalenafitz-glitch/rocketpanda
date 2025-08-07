import React from 'react';
import { Shield, Users, Zap, Target } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure & Audited",
      description: "Smart contracts audited by top security firms"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Governed by our amazing panda community"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Built on cutting-edge blockchain technology"
    },
    {
      icon: Target,
      title: "Mission Focused",
      description: "Dedicated to reaching the moon together"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            About RocketPanda
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            RocketPanda isn't just another memecoin – it's a pumping revolution. Our helmet-wearing panda represents the spirit of explosive growth, 
            adventure, and the relentless pursuit of massive gains in the crypto space.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/10 group"
            >
              <div className="mb-4">
                <feature.icon className="w-12 h-12 text-cyan-400 group-hover:text-purple-400 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-600/30">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-white">
                The RocketPanda Mission
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Our mission is simple: create explosive pumps, engaging community experiences, and massive profits while building 
                a strong army of panda pump enthusiasts. With our unique tokenomics and pump-focused features, 
                we're not just going to the moon – we're pumping straight to Mars.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-medium">
                  Deflationary
                </span>
                <span className="bg-purple-500/20 text-purple-400 px-4 py-2 rounded-full text-sm font-medium">
                  Auto-Staking
                </span>
                <span className="bg-pink-500/20 text-pink-400 px-4 py-2 rounded-full text-sm font-medium">
                  Community Rewards
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-lg blur-xl"></div>
              <div className="relative bg-gray-900/80 rounded-lg p-6 border border-cyan-500/30">
                <h4 className="text-xl font-bold mb-4 text-cyan-400">Tokenomics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Total Supply:</span>
                    <span className="text-white font-bold">1,000,000,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Liquidity Pool:</span>
                    <span className="text-white font-bold">40%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Community:</span>
                    <span className="text-white font-bold">35%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Development:</span>
                    <span className="text-white font-bold">25%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;