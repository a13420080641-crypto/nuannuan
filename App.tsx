import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Media } from './components/Media';
import { Lore } from './components/Lore';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen w-full bg-white text-gray-900 selection:bg-pink-200 selection:text-pink-900 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Media />
        <Lore />
      </main>
      <Footer />
    </div>
  );
}

export default App;