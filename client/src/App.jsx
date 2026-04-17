import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import SkillDetail from './pages/SkillDetail.jsx';
import { portfolioData } from './data/portfolioData.js';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const mainContent = (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <Hero data={portfolioData.hero} />
      <About data={portfolioData.about} />
      <Skills skills={portfolioData.skills} />
      <Projects projects={portfolioData.projects} />
      <Contact contact={portfolioData.contact} />
      <Footer social={portfolioData.social} />
    </motion.main>
  );

  return (
    <div className="app">
      <BrowserRouter>
        <Navbar />
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              className="loader-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="loader" />
            </motion.div>
          ) : (
            <Routes>
              <Route path="/" element={mainContent} />
              <Route path="/skills/:category" element={<SkillDetail skillDetails={portfolioData.skillDetails} />} />
            </Routes>
          )}
        </AnimatePresence>
      </BrowserRouter>
    </div>
  );
}

export default App;
