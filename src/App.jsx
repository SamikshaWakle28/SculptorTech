import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Gallery from './components/Gallery';
import EnquireBtn from './components/EnquireBtn';
import Chatbot from './components/Chatbot';
import SocialIcons from './components/SocialMedia';
import Project from './components/Product';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 relative">

      <Nav />

      {/* Floating buttons */}
      <div className="fixed bottom-6 right-4 md:right-6 z-50 flex flex-col items-end gap-3">
        <Chatbot />
        <SocialIcons />
        <EnquireBtn />
      </div>

      {/* Sections with IDs (🔥 MAIN FIX) */}
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="product">
        <Project />
      </section>

      <section id="clients">
        <Clients />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <section id="gallery">
        <Gallery />
      </section>

      
    </div>
  );
}

export default App;