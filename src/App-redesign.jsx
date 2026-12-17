import React from 'react';
import './styles/editorial.css';

import Navbar from './components/Navbar';
import HeroAboutSection from './components/HeroAboutSection';
import PublicationsSection from './components/PublicationsSection';
import ProjectsSection from './components/ProjectsSection';
import CVSection from './components/CVSection';
import PatentsSection from './components/PatentsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <HeroAboutSection />
        <PublicationsSection />
        <ProjectsSection />
        <CVSection />
        <PatentsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;