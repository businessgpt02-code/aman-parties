import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import './Portfolio.css';

const portfolioData = [
  { id: 1, category: 'weddings', title: 'Royal Emirates', size: 'large', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200' },
  { id: 2, category: 'corporate', title: 'Tech Summit', size: 'small', img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800' },
  { id: 3, category: 'private', title: 'Yacht Gala', size: 'medium', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000' },
  { id: 4, category: 'weddings', title: 'Desert Vows', size: 'medium', img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000' },
  { id: 5, category: 'corporate', title: 'Brand Launch', size: 'large', img: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1200' },
  { id: 6, category: 'private', title: 'Gatsby Bash', size: 'small', img: 'https://images.unsplash.com/photo-1533174000265-e8cb9764d2b5?auto=format&fit=crop&w=800' },
];

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredProjects = filter === 'all' 
    ? portfolioData 
    : portfolioData.filter(project => project.category === filter);

  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Exhibitions | APOS AMAN</title>
        <meta name="description" content="View our curated gallery of luxury events." />
      </Helmet>

      {/* Intro */}
      <section className="portfolio-intro section">
        <div className="container">
          <motion.h1 
            className="massive-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            The <span className="text-italic">Gallery.</span>
          </motion.h1>

          <motion.div 
            className="portfolio-filters mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Works</button>
            <button className={`filter-btn ${filter === 'weddings' ? 'active' : ''}`} onClick={() => setFilter('weddings')}>Weddings</button>
            <button className={`filter-btn ${filter === 'corporate' ? 'active' : ''}`} onClick={() => setFilter('corporate')}>Corporate</button>
            <button className={`filter-btn ${filter === 'private' ? 'active' : ''}`} onClick={() => setFilter('private')}>Private</button>
          </motion.div>
        </div>
      </section>

      {/* Masonry / Staggered Grid */}
      <section className="portfolio-grid-section">
        <div className="container">
          <motion.div layout className="staggered-grid">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`portfolio-item ${project.size}`}
                  key={project.id}
                  onClick={() => setSelectedImage(project.img)}
                >
                  <img src={project.img} alt={project.title} />
                  <div className="portfolio-meta-overlay">
                    <h3>{project.title}</h3>
                    <span>View Project</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Minimalist Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
              <FiX />
            </button>
            <motion.img 
              src={selectedImage} 
              alt="Enlarged Portfolio"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
