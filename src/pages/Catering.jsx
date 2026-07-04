import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import './Catering.css';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const Catering = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [
    'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=2000'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="catering-wrapper">
      <Helmet>
        <title>AJC Catering Division | Luxury Event Catering & Hospitality UAE</title>
        <meta name="description" content="Curating refined culinary experiences across Dubai and the UAE through luxury catering, elevated hospitality, and beautifully crafted dining moments." />
      </Helmet>

      {/* Hero Section */}
      <section className="section catering-hero">
        <div className="container">
          <motion.div 
            className="catering-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <h1 className="massive-title">
              Catering <br/>
              <span className="text-italic">Division</span>
            </h1>
            <p className="hero-desc editorial-text">
              Curating refined culinary experiences across Dubai and the UAE through luxury catering, elevated hospitality, and beautifully crafted dining moments for weddings, corporate gatherings, VIP events, and private celebrations.
            </p>
            <div className="hero-btn-group">
              <a href="#culinary" className="btn btn-primary no-hover">Explore Menus</a>
              <Link to="/contact" className="btn btn-outline ml-4">Book Your Event</Link>
            </div>
          </motion.div>
        </div>
        
        <div className="catering-hero-bg">
          <AnimatePresence>
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "linear" }}
              className="hero-slide-img"
              style={{ 
                backgroundImage: `url('${heroImages[currentSlide]}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1
              }}
            />
          </AnimatePresence>
          <div className="hero-overlay"></div>
        </div>
      </section>

      {/* Intro Experience Section */}
      <section className="section intro-catering-section">
        <div className="container">
          <div className="grid-2-col items-center gap-16">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="section-tag">UAE’s Trusted Service Partner</span>
              <h2 className="section-title mt-4">Where Culinary Art Meets <br/><span className="text-italic">Exceptional Hospitality</span></h2>
              <div className="editorial-text mt-4 space-y-6">
                <p>
                  At AJC Catering Division, we believe catering is more than food — it is an experience designed to impress, connect, and create unforgettable memories.
                </p>
                <p>
                  From elegant presentations and live culinary stations to personalized menus and seamless guest service, we craft sophisticated dining experiences tailored to every occasion.
                </p>
                <p>
                  Our team combines culinary creativity, hospitality excellence, and operational precision to transform every event into a premium celebration.
                </p>
              </div>
            </motion.div>
            <motion.div 
              className="intro-catering-visual"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="visual-stack">
                <img src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1000" alt="Culinary Art" className="img-rounded main-img" />
                <div className="visual-accent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Experience Cards */}
      <section className="section signature-experience-section bg-secondary">
        <div className="container">
          <div className="text-center mb-24">
            <span className="section-tag">Excellence</span>
            <h2 className="massive-title mt-4">Signature <span className="text-italic">Experiences</span></h2>
          </div>
          
          <div className="signature-grid">
              {[
                { title: 'Luxury Weddings', desc: 'Elegant dining experiences crafted for unforgettable wedding celebrations and receptions.', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800' },
                { title: 'Corporate Dining', desc: 'Professional catering solutions for conferences, executive events, and corporate gatherings.', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800' },
                { title: 'Private Celebrations', desc: 'Customized catering experiences for birthdays, VIP gatherings, and exclusive private events.', img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800' },
                { title: 'Hospitality Partnerships', desc: 'Premium banquet and catering support for hotels, restaurants, and hospitality venues.', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800' }
              ].map((item, idx) => (
                <motion.div 
                  className={`signature-card ${idx === 3 ? 'hospitality-card' : ''}`} 
                  key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="card-img">
                  <img src={item.img} alt={item.title} />
                  <div className="card-overlay"></div>
                </div>
                <div className="card-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <FiArrowUpRight className="card-arrow" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culinary Showcase Section */}
      <section className="section culinary-showcase-section" id="culinary">
        <div className="container">
          <div className="text-center mb-24">
            <span className="section-tag">Culinary Art</span>
            <h2 className="massive-title mt-4">Crafted For Every <span className="text-italic">Occasion</span></h2>
          </div>
          
          <div className="occasion-marquee">
            <div className="marquee-inner">
              {[
                'International Cuisine', 'Live Cooking Stations', 'Premium Desserts',
                'Beverage Experiences', 'Fine Dining Setups', 'Outdoor Catering',
                'VIP Hospitality', 'International Cuisine', 'Live Cooking Stations',
                'International Cuisine', 'Live Cooking Stations', 'Premium Desserts'
              ].map((pill, idx) => (
                <div key={idx} className="occasion-pill">
                  <span className="pill-dot"></span>
                  {pill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section - INDUSTRIAL MATRIX STYLE */}
      <section className="section featured-services-section">
        <div className="container">
          <div className="services-header text-center mb-24">
            <span className="section-tag">Service Portfolio</span>
            <h2 className="massive-title mt-4">What We <span className="text-italic">Deliver</span></h2>
          </div>
          
          <div className="catering-bento-grid">
            {[
              { 
                num: '01', 
                title: 'Bespoke Event Catering', 
                desc: 'Customized menus and luxury dining concepts tailored to your event theme and audience.',
                img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800',
                size: 'large'
              },
              { 
                num: '02', 
                title: 'Live Culinary Stations', 
                desc: 'Interactive food experiences including grills, pasta stations, and beverage bars.',
                img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
                size: 'small'
              },
              { 
                num: '03', 
                title: 'Premium Banquet Services', 
                desc: 'Professional banquet coordination and hospitality staffing for luxury events.',
                img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800',
                size: 'small'
              },
              { 
                num: '04', 
                title: 'Wedding Catering', 
                desc: 'Elegant food presentation designed for unforgettable wedding celebrations.',
                img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800',
                size: 'medium'
              },
              { 
                num: '05', 
                title: 'Executive Corporate', 
                desc: 'Refined catering solutions for meetings, launches, and networking events.',
                img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800',
                size: 'medium'
              },
              { 
                num: '06', 
                title: 'VIP & Private Dining', 
                desc: 'Exclusive private dining experiences with personalized service and premium presentation.',
                img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800',
                size: 'large'
              }
            ].map((service, idx) => (
              <motion.div 
                className={`bento-service-card card-${service.size}`} 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="bento-bg" style={{ backgroundImage: `url(${service.img})` }}></div>
                <div className="bento-overlay"></div>
                <div className="bento-content">
                  <span className="bento-num">{service.num}</span>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
                <div className="bento-accent-line"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The AJC Difference - KINETIC EVOLUTION SECTION */}
      <section className="section ajc-difference-kinetic bg-secondary">
        <div className="container">
          <div className="difference-header-grid mb-32">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="section-tag">The AJC Difference</span>
              <h2 className="massive-title mt-4">Redefining <br/><span className="text-italic">The Standards.</span></h2>
            </motion.div>
            <motion.div 
              className="header-meta-text"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <p className="editorial-text opacity-70">
                Beyond traditional catering, we provide a holistic hospitality ecosystem driven by precision, passion, and an unbreakable commitment to excellence.
              </p>
              <div className="kinetic-accent-line"></div>
            </motion.div>
          </div>

          <div className="ajc-kinetic-grid">
            {[
              { 
                title: 'Elevated Culinary Art', 
                desc: 'Our chefs curate bespoke menus that blend international flavors with avant-garde presentation techniques.',
                icon: '01',
                img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800'
              },
              { 
                title: 'Precision Hospitality', 
                desc: 'Professional service teams trained to anticipate needs and deliver seamless, world-class guest experiences.',
                icon: '02',
                img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800'
              },
              { 
                title: 'Operational Mastery', 
                desc: 'From logistical planning to flawless execution, we manage every detail with surgical precision.',
                icon: '03',
                img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800'
              }
            ].map((feature, idx) => (
              <motion.div 
                className="kinetic-item-wrap" 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
              >
                <div className="kinetic-card-premium">
                  <div className="kinetic-img-box">
                    <img src={feature.img} alt={feature.title} />
                    <div className="kinetic-scan-effect"></div>
                  </div>
                  <div className="kinetic-content">
                    <div className="kinetic-top">
                      <span className="kinetic-num">{feature.icon}</span>
                      <div className="kinetic-orbit">
                        <div className="orbit-dot"></div>
                      </div>
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.desc}</p>
                    <div className="kinetic-footer">
                      <span className="status-label">Operational Excellence</span>
                      <div className="status-pulse"></div>
                    </div>
                  </div>
                  <div className="kinetic-border-corner top-right"></div>
                  <div className="kinetic-border-corner bottom-left"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Atmosphere Section */}
      <section className="section event-atmosphere-section">
        <div className="container">
          <div className="atmosphere-content-box">
            <div className="atmosphere-text">
              <span className="section-tag">Ambience & Style</span>
              <h2 className="massive-title mt-4">Designed To Impress <br/><span className="text-italic">Every Guest</span></h2>
              <p className="editorial-text mt-4 opacity-70">
                From sophisticated table arrangements and luxury buffet styling to live culinary experiences and VIP hospitality setups, our catering division focuses on creating immersive dining environments that elevate every event.
              </p>
            </div>
            <div className="atmosphere-visual">
              <img src="https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=1200" alt="Event Atmosphere" className="img-rounded" />
              <div className="atmosphere-overlay-accent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Metrics Section */}
      <section className="section experience-metrics-section bg-secondary">
        <div className="container">
          <div className="text-center mb-24">
            <span className="section-tag">By The Numbers</span>
            <h2 className="section-title mt-4">Delivering Excellence Across <br/><span className="text-italic">Every Event</span></h2>
          </div>
          
          <div className="catering-orbital-metrics">
            <div className="orbital-center">
              <div className="center-circle">
                <span className="center-label">AJC</span>
                <span className="center-sub">CATERING</span>
              </div>
              <div className="orbital-ring"></div>
              <div className="orbital-ring-outer"></div>
            </div>
            
            <div className="orbital-nodes">
              {[
                { label: 'Luxury Wedding Experiences', value: '500+', pos: 'top-left' },
                { label: 'Corporate Event Catering', value: '1200+', pos: 'top-right' },
                { label: 'VIP Private Gatherings', value: '300+', pos: 'right' },
                { label: 'Hospitality Venue Partnerships', value: '45+', pos: 'bottom-right' },
                { label: 'Professional Service Teams', value: '250+', pos: 'bottom-left' },
                { label: 'Tailored Culinary Concepts', value: '1000+', pos: 'left' }
              ].map((stat, idx) => (
                <motion.div 
                  className={`orbital-node node-${stat.pos}`} 
                  key={idx}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.8 }}
                >
                  <div className="node-connector"></div>
                  <div className="node-content">
                    <span className="node-value">{stat.value}</span>
                    <p className="node-label">{stat.label}</p>
                  </div>
                  <div className="node-dot"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section final-cta-catering">
        <div className="container">
          <div className="cta-box-premium text-center">
            <span className="section-tag" style={{ display: 'block', textAlign: 'center', marginBottom: '2rem', opacity: 0.6 }}>PREMIUM UAE CATERING SERVICES</span>
            <h2 className="massive-title">Luxury Catering. <br/><span className="text-italic">Exceptional Dining Experiences.</span></h2>
            <p className="editorial-text mt-8 mx-auto max-w-editorial opacity-70">
              From corporate catering and luxury weddings to private celebrations and VIP gatherings, our catering division delivers premium cuisine, elegant presentation, and world-class hospitality across Dubai and the UAE.
            </p>
            <div className="flex-center mt-12">
              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catering;
