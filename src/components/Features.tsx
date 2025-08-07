import React from 'react';
import { Coins, Gift, TrendingUp, Users, Lock, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Coins,
      title: "Auto-Staking Rewards",
      description: "Earn passive income just by holding PumpPanda in your wallet",
      color: "from-cyan-400 to-blue-500"
    },
    {
      icon: Gift,
      title: "NFT Airdrops",
      description: "Exclusive rocket panda-themed NFTs dropped to loyal holders",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: TrendingUp,
      title: "Deflationary Mechanism",
      description: "Token burns with every transaction increase scarcity",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: Users,
      title: "Community Governance",
      description: "Vote on important decisions and shape the future",
      color: "from-orange-400 to-red-500"
    },
    {
      icon: Lock,
      title: "Liquidity Locked",
      description: "100% of liquidity locked for 2 years for security",
      color: "from-indigo-400 to-purple-500"
    },
    {
      icon: Zap,
      title: "Lightning Transactions",
      description: "Fast and cheap transactions on optimized blockchain",
      color: "from-yellow-400 to-orange-500"
    }
  ];

  return (
    <section id="features" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            RocketPanda is packed with pump-focused features designed to maximize gains and ensure explosive growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-transparent transition-all duration-300 transform hover:scale-105 hover:shadow-2xl overflow-hidden"
            >
              {/* Animated background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Glowing border effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-cyan-400 group-hover:to-purple-500 transition-all duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>

              {/* Floating particles effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
              <div className="absolute bottom-4 left-4 w-1 h-1 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300 delay-100"></div>
            </div>
          ))}
        </div>

        {/* Additional feature highlight */}
        <div className="mt-16 relative">
          <div className="bg-gradient-to-r from-gray-800/80 to-gray-700/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-600/30 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5"></div>
            <div className="relative z-10 text-center">
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Coming Soon: RocketSwap DEX
              </h3>
              <p className="text-xl text-gray-300 mb-6 max-w-2xl mx-auto">
                Our own decentralized exchange with the lowest fees in the galaxy and exclusive pump-focused trading pairs
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="bg-cyan-500/20 text-cyan-400 px-6 py-3 rounded-full font-medium">
                  0.1% Trading Fees
                </div>
                <div className="bg-purple-500/20 text-purple-400 px-6 py-3 rounded-full font-medium">
                  Yield Farming
                </div>
                <div className="bg-pink-500/20 text-pink-400 px-6 py-3 rounded-full font-medium">
                  Exclusive Pairs
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;