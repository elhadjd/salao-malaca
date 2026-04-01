// src/App.tsx
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HairServices from './components/HairServices';
import NailServices from './components/NailServices';
import PricingTable from './components/PricingTable';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsApp';
import Services from './components/services';
import Gallery from './components/Gallery';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 overflow-x-hidden">
      <Header isScrolled={isScrolled} />
      <Hero />
      <Services />
      <HairServices />
      <NailServices />
      <Gallery />
      <PricingTable />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;