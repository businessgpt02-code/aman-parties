import { Helmet } from 'react-helmet-async';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { FiArrowRight, FiShield, FiZap, FiAward } from 'react-icons/fi';
import './Home.css';

const fadeUp = {
  hidden: { opacity: 0, y: 100 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const Home = () => {
  const containerRef = useRef(null);
  const pillarsRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="home-wrapper" ref={containerRef}>
      <Helmet>
        <title>AJC | Abdul Jalal Companies - Luxury Event & Multi-Service Group UAE</title>
        <meta name="description" content="AJC (Abdul Jalal Companies) is a Dubai-based multi-service group delivering premium event management, hospitality staffing, technical services, and catering across the UAE." />
        <meta name="keywords" content="AJC, Abdul Jalal Companies, Luxury Events Dubai, Hospitality Staffing UAE, Technical Services Dubai, Catering Solutions UAE" />
      </Helmet>

      {/* Hero Section - AJC (Abdul Jalal Companies) */}
      <section className="hero-cinematic">
        <motion.div 
          className="hero-bg-parallax"
          style={{ y: yParallax, opacity: opacityFade }}
        >
          <img src="/ajc/herosection1.png" alt="AJC Group - Abdul Jalal Companies UAE" />
          <div className="hero-vignette"></div>
        </motion.div>
        
        <div className="container hero-content-editorial">
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <h1 className="hero-title-massive">
              <span className="text-line">AJC</span>
              <span className="text-line"><span className="text-italic">Building Experiences.</span></span>
              <span className="text-line"><span className="text-italic">Delivering Excellence.</span></span>
            </h1>
          </motion.div>
          
          <motion.div 
            className="hero-bottom-meta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <p className="editorial-text hero-desc">
              Abdul Jalal Companies is a Dubai-based multi-service group delivering premium events, technical solutions, and hospitality excellence across the UAE.
            </p>
            <div className="hero-actions">
              <button 
                onClick={() => pillarsRef.current?.scrollIntoView({ behavior: 'smooth' })} 
                className="btn btn-primary hero-btn no-hover"
              >
                Explore AJC
              </button>
              <Link to="/contact" className="btn btn-outline hero-btn ml-4">Inquire</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Pillars of Excellence */}
      <section ref={pillarsRef} className="section divisions-showcase">
        <div className="container">
          <motion.div 
            className="asym-header flex-asym"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <h2 className="section-title">Our <span className="text-italic">Pillars.</span></h2>
            <p className="editorial-text">Three specialized divisions under AJC delivering premium events, technical solutions, and hospitality excellence across the UAE.</p>
          </motion.div>

          <div className="divisions-grid">
            {[
              { 
                id: 'aman', 
                title: 'Event & Hospitality', 
                subtitle: 'VISIONARY EXPERIENCES',
                company: 'AMAN Parties Organizers Services LLC',
                desc: 'From luxury events to professional hospitality staffing, AMAN Parties delivers exceptional guest experiences with seamless execution.',
                img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800'
              },
              { 
                id: 'technical', 
                title: 'Technical Services', 
                subtitle: 'PRECISION ENGINEERING',
                company: 'Afruja Rafa Technical Services',
                desc: 'Expert technical and maintenance solutions supporting residential and commercial operations with reliability and engineering precision.',
                img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800'
              },
              { 
                id: 'catering', 
                title: 'Catering Solutions', 
                subtitle: 'CULINARY MASTERY',
                company: 'Catering Division',
                desc: 'Bespoke culinary experiences for corporate functions, weddings, and private gatherings, tailored to the highest hospitality standards.',
                img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800'
              },
            ].map((div, idx) => (
              <motion.div 
                className="division-card" 
                key={div.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10%" }}
                variants={fadeUp}
                transition={{ delay: idx * 0.2 }}
              >
                <div className="division-img-wrap">
                  <img src={div.img} alt={`AJC Division: ${div.company} - ${div.title}`} loading="lazy" />
                  <div className="division-overlay">
                    <div className="division-content">
                      <span className="division-subtitle">{div.subtitle}</span>
                      <h3 className="division-title">{div.title}</h3>
                      <p className="division-company" style={{ color: 'var(--color-accent)', fontSize: '0.8rem', marginBottom: '1rem', fontWeight: 'bold' }}>{div.company}</p>
                      <p className="division-desc">{div.desc}</p>
                      <Link 
                        to={
                          div.id === 'aman' ? '/aman-parties' : 
                          div.id === 'technical' ? '/afruja-technical' : 
                          div.id === 'catering' ? '/catering-solutions' : 
                          '/services'
                        } 
                        className="division-link"
                      >
                        Explore <FiArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section contact-cta-section">
        <div className="container">
          <motion.div 
            className="cta-card glass-panel"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Decorative elements */}
            <div className="cta-corner top-left"></div>
            <div className="cta-corner top-right"></div>
            <div className="cta-corner bottom-left"></div>
            <div className="cta-corner bottom-right"></div>
            <div className="cta-grid-bg"></div>
            
            <div className="cta-content-inner">
              <motion.span 
                className="cta-subtitle"
                initial={{ opacity: 0, letterSpacing: "0.2em" }}
                whileInView={{ opacity: 0.6, letterSpacing: "0.5em" }}
                transition={{ duration: 1.5 }}
              >
                UAE MULTI-SERVICE GROUP
              </motion.span>
              <h2 className="massive-text text-center">Ready to Build With <br /> <span className="text-italic">Excellence?</span></h2>
              <div className="cta-separator"></div>
              <p className="editorial-text text-center mt-6">
                Partner with AJC Group for premium event management, hospitality staffing, technical services, and catering solutions tailored for businesses, hotels, corporate events, and luxury experiences across the UAE.
              </p>
              <div className="flex-center mt-12">
                <Link to="/contact" className="btn btn-primary btn-large cta-magnetic-btn">
                  <span>Contact Us→</span>
                </Link>
              </div>
            </div>
            
            {/* Abstract floating nodes */}
            <div className="cta-nodes">
              <div className="cta-node node-1"></div>
              <div className="cta-node node-2"></div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

