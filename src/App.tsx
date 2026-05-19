import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Cursor from '@/components/layout/Cursor';
import Noise from '@/components/layout/Noise';
import ScrollProgress from '@/components/layout/ScrollProgress';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Preloader from '@/components/layout/Preloader';

import Home from '@/pages/Home';
import About from '@/pages/About';
import Websites from '@/pages/Websites';
import Projects from '@/pages/Projects';
import ProjectDetail from '@/pages/ProjectDetail';
import SanskritTech from '@/pages/SanskritTech';
import Journey from '@/pages/Journey';
import Contact from '@/pages/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  return (
    <>
      <Noise />
      <Cursor />
      <ScrollProgress />
      
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/websites" element={<Websites />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/sanskrit-tech" element={<SanskritTech />} />
              <Route path="/journey" element={<Journey />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </AnimatePresence>
          <Footer />
        </>
      )}
    </>
  );
}
