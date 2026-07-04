import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'framer-motion';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CustomCursor from './components/CustomCursor';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Contact from './pages/Contact';
import AmanParties from './pages/AmanParties';
import Afruja from './pages/Afruja';
import Catering from './pages/Catering';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/aman-parties" element={<AmanParties />} />
        <Route path="/afruja-technical" element={<Afruja />} />
        <Route path="/catering-solutions" element={<Catering />} />
      </Routes>
    </AnimatePresence>
  );
};

const AppContent = () => {
  const location = useLocation();
  const isGoldTheme = ['/', '/afruja-technical', '/contact'].includes(location.pathname);
  
  useEffect(() => {
    if (isGoldTheme) {
      document.body.classList.add('home-logo-theme');
    } else {
      document.body.classList.remove('home-logo-theme');
    }
    return () => document.body.classList.remove('home-logo-theme');
  }, [isGoldTheme]);
  
  return (
    <div className={`app-container ${isGoldTheme ? 'home-logo-theme' : ''}`}>
      <CustomCursor />
      <div className="orb-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <AnimatedRoutes />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <HelmetProvider>
      <Router>
        <AppContent />
      </Router>
    </HelmetProvider>
  );
}

export default App;
