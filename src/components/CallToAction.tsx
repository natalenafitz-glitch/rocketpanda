import React from 'react';
import { Rocket, Twitter, MessageCircle, Globe } from 'lucide-react';

const CallToAction = () => {
  const socialLinks = [
    { icon: Twitter, label: 'Twitter', href: 'https://x.com/rocketpandameme', color: 'hover:text-blue-400' },
    { icon: MessageCircle, label: 'Telegram', href: '#', color: 'hover:text-cyan-400' },
    { icon: Globe, label: 'Website', href: '#', color: 'hover:text-purple-400' }
  ];

  return (
    <section id="join" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <Rocket className="w-8 h-8 text-cyan-400 animate-bounce" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Join the Pump Army
            </h2>
            <Rocket className="w-8 h-8 text-purple-400 animate-bounce delay-500" />
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Ready to embark on the most explosive pump adventure? Join thousands of pump enthusiasts on our rocket ride to the moon!
          </p>
        </div>

        {/* Main CTA Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-gray-800/80 to-gray-700/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-gray-600/30 relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-pink-500/5 animate-gradient-x"></div>
            
            <div className="relative z-10">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-4 text-white">
                    Don't Miss Out!
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    RocketPanda is launching soon with exclusive benefits for early adopters. 
                    Get whitelisted now and receive bonus tokens, exclusive NFTs, and early access to our DEX.
                  </p>
                  
                  {/* Benefits list */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                      <span className="text-gray-300">20% bonus tokens for early investors</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-200"></div>
                      <span className="text-gray-300">Exclusive rocket panda helmet NFT airdrop</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse delay-400"></div>
                      <span className="text-gray-300">VIP access to RocketSwap DEX</span>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  {/* Main CTA Button */}
                  <button className="w-full bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/25 animate-pulse-slow mb-6">
                    🚀 How to Buy RocketPanda 🚀
                  </button>

                  {/* Social Links */}
                  <div className="flex justify-center gap-6">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className={`text-gray-400 ${social.color} transition-all duration-300 transform hover:scale-125`}
                        aria-label={social.label}
                      >
                        <social.icon size={24} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full animate-ping"></div>
            <div className="absolute bottom-4 left-4 w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">
            © 2024 RocketPanda. All rights reserved. | Not financial advice. DYOR.
          </p>
          <div className="flex justify-center gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-cyan-400 transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;