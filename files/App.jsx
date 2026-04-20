import React, { useState, useEffect } from 'react';
import './styles/global.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ARModal from './components/ARModal';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [arDish, setArDish] = useState(null);

  // Scroll spy
  useEffect(() => {
    const sections = ['hero', 'menu', 'about', 'contact'];
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navigateTo = sectionId => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />
      <Hero onNavigate={navigateTo} />
      <Menu onARClick={setArDish} />
      <About />
      <Contact />
      <Footer onNavigate={navigateTo} />

      {arDish && (
        <ARModal dish={arDish} onClose={() => setArDish(null)} />
      )}
    </div>
  );
}

export default App;
