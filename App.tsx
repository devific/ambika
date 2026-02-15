import React from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { FeaturedCollections, VijayMahotsav } from './components/sections/Collections';
import { GanpatiOrnaments } from './components/sections/Ganpati';
import { CTABanner } from './components/sections/CTABanner';
import { TabsSection } from './components/sections/TabsSection';
import { Testimonial, Promises, Blog } from './components/sections/BrandFeatures';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-sand-50 font-sans selection:bg-gold-500 selection:text-plum-950">
      <Header />
      
      <main>
        <Hero />
        <FeaturedCollections />
        <GanpatiOrnaments />
        <VijayMahotsav />
        <CTABanner />
        <TabsSection />
        <Testimonial />
        <Promises />
        <Blog />
      </main>

      <Footer />
    </div>
  );
};

export default App;