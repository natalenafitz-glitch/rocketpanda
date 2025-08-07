import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import CallToAction from './components/CallToAction';
import ParticleBackground from './components/ParticleBackground';
import Navigation from './components/Navigation';

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      <ParticleBackground />
      <Navigation />
      <main className="relative z-10">
        <Hero scrollY={scrollY} />
        <About />
        <Features />
        <CallToAction />
      </main>
    </div>
  );
}

export default App;