import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiUsers, FiStar, FiAward, FiTarget, FiHeart, FiArrowUpRight } from 'react-icons/fi';
import './AmanParties.css';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const AmanParties = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [
    '/aman parties/herosection1.png',
    '/aman parties/herosection2.png',
    '/aman parties/herosection3.png',
    '/aman parties/herosection4.png'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="aman-page-wrapper">
      <Helmet>
        <title>AMAN Parties Organizers Services LLC | Premium Events & Staffing UAE</title>
        <meta name="description" content="AMAN Parties Organizers Services LLC: Dubai's leading hospitality and event solutions company. Specializing in event management, hospitality staffing, and premium guest experiences since 2003." />
        <meta name="keywords" content="AMAN Parties, Event Management Dubai, Hospitality Staffing UAE, Waiters Dubai, Hostesses UAE, Luxury Event Staffing" />
      </Helmet>

      {/* Hero Section */}
      <section className="aman-hero">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="aman-hero-content text-left"
          >
            <span className="section-tag">Established 2003</span>
            <h1 className="massive-title mt-2">
              AMAN Parties <br/><span className="text-italic">Organizers Services LLC</span>
            </h1>
            <p className="hero-desc mt-6">
              Delivering premium event management, hospitality staffing, and guest experience solutions across Dubai and the UAE with professionalism, precision, and excellence since 2003.
            </p>
            <div className="hero-btn-group mt-1 gap-6">
              <a href="#services" className="btn btn-primary no-hover">Explore Services</a>
              <Link to="/contact" className="btn btn-outline ml-4">Contact Us</Link>
            </div>
          </motion.div>
        </div>
        <div className="aman-hero-bg">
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

      {/* About Section */}
      <section className="section about-aman-section">
        <div className="container">
          <div className="grid-2-col align-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="about-aman-text"
            >
              <h2 className="section-title">Crafting Exceptional <br/><span className="text-italic">Experiences Since 2003.</span></h2>
              <p className="editorial-text mt-4">
                AMAN Parties Organizers Services LLC is a Dubai-based hospitality and event solutions company specializing in event execution, staffing support, and premium guest experiences.
              </p>
              <p className="editorial-text mt-4">
                With years of industry expertise, our team provides highly trained, multilingual, and professional personnel tailored for hotels, restaurants, private events, corporate functions, and luxury hospitality environments.
              </p>
              <p className="editorial-text mt-4">
                Our commitment to operational excellence, professionalism, and seamless coordination allows us to deliver memorable experiences that exceed client expectations.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="about-aman-img"
            >
              <img src="/aman parties/next1.png" alt="AMAN Parties Experience" className="img-parallax" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values - UNIQUE DECONSTRUCTED LAYOUT */}
      <section className="section mvv-deconstructed">
        <div className="container">
          <div className="philosophy-header text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-tag">Our Foundation</span>
              <h2 className="massive-philosophy-title">
                <span className="outline-text">CORE</span> <br/>
                <span className="solid-text text-italic">Philosophy.</span>
              </h2>
            </motion.div>
          </div>

          <div className="philosophy-grid-unique">
            {/* Mission - Large Feature Card */}
            <motion.div 
              className="phil-card card-mission"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="phil-number">01</div>
              <div className="phil-icon-wrap"><FiTarget /></div>
              <div className="phil-content">
                <span className="phil-label">The Purpose</span>
                <h3>Our Mission</h3>
                <p>To deliver exceptional hospitality and event solutions through professionalism, innovation, and outstanding service standards that create unforgettable guest experiences.</p>
              </div>
              <div className="phil-bg-glow"></div>
            </motion.div>

            {/* Vision - Tall Elegant Card */}
            <motion.div 
              className="phil-card card-vision"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="phil-number">02</div>
              <div className="phil-icon-wrap"><FiStar /></div>
              <div className="phil-content">
                <span className="phil-label">The Future</span>
                <h3>Our Vision</h3>
                <p>To become one of the UAE’s leading hospitality and event support companies, recognized for reliability, service excellence, and operational quality.</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Services Section - IMMERSIVE EDITORIAL LIST */}
      <section className="section services-aman-section" id="services">
        <div className="container">
          <div className="services-list-header mb-24">
            <span className="section-tag">Expert Solutions</span>
            <h2 className="massive-title">Our <br/><span className="text-italic">Services.</span></h2>
          </div>

          <div className="services-immersive-list">
            {[
              {
                title: 'Event Management',
                desc: 'Professional planning and execution for weddings, corporate events, private celebrations, and large-scale gatherings.',
                roles: ['Weddings', 'Corporate Events', 'Private Parties', 'Exhibitions', 'Conferences', 'Galas'],
                icon: <FiStar />
              },
              {
                title: 'Hospitality Staffing',
                desc: 'Highly trained professional staff for luxury hospitality operations across the UAE.',
                roles: ['Waiters', 'Hostesses', 'Bartenders', 'Food Runners', 'Housekeeping', 'Bellboys', 'Valet Staff'],
                icon: <FiUsers />
              },
              {
                title: 'Contract Staffing',
                desc: 'Flexible staffing solutions tailored to seasonal demand and operational support.',
                roles: ['Short-term Projects', 'Seasonal Support', 'Back-of-house', 'Front-desk', 'Operational Help'],
                icon: <FiCheckCircle />
              },
              {
                title: 'Event Support',
                desc: 'Dedicated support teams ensuring smooth event operations and guest coordination.',
                roles: ['Guest Coordination', 'Venue Management', 'Technical Support', 'On-site Execution'],
                icon: <FiAward />
              },
              {
                title: 'Catering Support',
                desc: 'Professional banquet support personnel for luxury environments and private functions.',
                roles: ['Banquet Staff', 'Kitchen Support', 'Buffet Servers', 'Silver Service Specialists'],
                icon: <FiTarget />
              }
            ].map((srv, idx) => (
              <motion.div 
                className="service-slat-row"
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="slat-main">
                  <div className="slat-left">
                    <span className="slat-num">0{idx + 1}</span>
                    <h3>{srv.title}</h3>
                  </div>
                  <div className="slat-right">
                    <div className="slat-icon">{srv.icon}</div>
                    <FiArrowRight className="slat-arrow" />
                  </div>
                </div>
                
                <div className="slat-reveal">
                  <div className="slat-reveal-content">
                    <div className="slat-desc-col">
                      <p>{srv.desc}</p>
                    </div>
                    <div className="slat-tags-col">
                      <div className="tags-cloud">
                        {srv.roles.map((role, i) => <span key={i} className="slat-tag">{role}</span>)}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - IMMERSIVE CINEMATIC FEATURES */}
      <section className="section why-aman-revamped">
        <div className="container">
          <div className="why-header-minimal mb-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-tag">The AMAN Advantage</span>
              <h2 className="massive-title mt-4">
                Redefining <br/><span className="text-italic">Excellence.</span>
              </h2>
            </motion.div>
          </div>

          <div className="cinematic-feature-stack">
            {[
              { 
                title: 'Experienced Professionals', 
                desc: 'A skilled and multilingual workforce trained to deliver premium hospitality experiences with unparalleled grace and efficiency.',
                num: '01',
                img: '/aman parties/why_professionals.png',
                align: 'left'
              },
              { 
                title: 'Reliable Operations', 
                desc: 'Strong operational management ensuring consistency, punctuality, and service quality that sets industry benchmarks.',
                num: '02',
                img: '/aman parties/why_operations.png',
                align: 'right'
              },
              { 
                title: 'Tailored Solutions', 
                desc: 'Customized staffing and event support solutions designed around your specific requirements and brand identity.',
                num: '03',
                img: '/aman parties/why_solutions.png',
                align: 'left'
              },
              { 
                title: 'Trusted by Leaders', 
                desc: 'Supporting leading hotels, restaurants, resorts, and premium hospitality venues across the entire UAE landscape.',
                num: '04',
                img: '/aman parties/why_trust.png',
                align: 'right'
              }
            ].map((item, idx) => (
              <motion.div 
                className={`feature-cinematic-row ${item.align === 'right' ? 'row-reverse' : ''}`}
                key={idx}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="feature-visual">
                  <div className="visual-container">
                    <img src={item.img} alt={item.title} className="feature-img" />
                    <div className="visual-overlay"></div>
                  </div>
                  <motion.div 
                    className="feature-num-floating"
                    initial={{ opacity: 0, x: item.align === 'left' ? 50 : -50 }}
                    whileInView={{ opacity: 0.1, x: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                  >
                    {item.num}
                  </motion.div>
                </div>
                
                <div className="feature-text-content">
                  <span className="feature-index">Feature / {item.num}</span>
                  <h3 className="feature-title-editorial">{item.title}</h3>
                  <div className="feature-accent-line"></div>
                  <p className="feature-desc-editorial">{item.desc}</p>
                  
                  <div className="feature-tags-minimal mt-8">
                    {['Hospitality', 'Excellence', 'Precision'].map((tag, i) => (
                      <span key={i} className="minimal-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Personnel - UNIQUE TALENT MATRIX */}
      <section className="section roles-aman-section" id="personnel">
        <div className="container">
          <div className="personnel-header mb-24">
            <span className="section-tag">Our Expertise</span>
            <h2 className="massive-title mt-4">Specialized <br/><span className="text-italic">Hospitality Personnel.</span></h2>
            <p className="editorial-text opacity-70 mt-4 max-w-editorial">
              Precision-trained expertise across every touchpoint of the luxury guest journey.
            </p>
          </div>

          <div className="personnel-talent-matrix">
            {[
              'Waiters & Waitresses', 'Hostesses', 'Bartenders', 'Baristas', 
              'Chefs', 'Silver Service', 'Housekeeping', 'Bellboys', 
              'Stewards', 'Valet Staff', 'Kitchen Support', 'Event Marshals'
            ].map((role, idx) => (
              <motion.div 
                className="talent-tile"
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="tile-content">
                  <span className="tile-num">/0{idx + 1}</span>
                  <h3>{role}</h3>
                  <div className="tile-arrow"><FiArrowUpRight /></div>
                </div>
                <div className="tile-bg-glow"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section - UNIQUE IMMERSIVE SCROLL */}
      <section className="section clients-aman-section" id="clients">
        <div className="container">
          <div className="clients-header-centered text-center mb-12">
            <span className="section-tag">Our Partners</span>
            <h2 className="massive-title mt-4">Trusted By <br/><span className="text-italic">Industry Leaders.</span></h2>
            <p className="editorial-text opacity-70 mt-4 mx-auto max-w-editorial">
              Supporting the vision of the world's most prestigious hospitality brands across the UAE.
            </p>
          </div>
        </div>

        <div className="brand-marquee-container">
          <div className="marquee-row marquee-left">
            {[
              'Jumeirah Group', 'Dubai Holding', 'Hilton Habtoor', 'Meydan Hotel', 
              'Anantara The Palm', 'Raffles The Palm', 'African Queen', 'Luxury Restaurants',
              'Jumeirah Group', 'Dubai Holding', 'Hilton Habtoor', 'Meydan Hotel'
            ].map((client, idx) => (
              <span key={idx} className="marquee-item">{client}</span>
            ))}
          </div>
          
          <div className="marquee-row marquee-right">
            {[
              'Atlantis The Royal', 'Burj Al Arab', 'One&Only', 'Address Hotels',
              'Four Seasons', 'Mandarin Oriental', 'Nikki Beach', 'Zuma Dubai',
              'Atlantis The Royal', 'Burj Al Arab', 'One&Only', 'Address Hotels'
            ].map((client, idx) => (
              <span key={idx} className="marquee-item">{client}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - REVAMPED PREMIUM */}
      <section className="section contact-aman-cta">
        <div className="container">
          <motion.div 
            className="cta-card-premium glass-panel"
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
                PREMIUM HOSPITALITY & EVENTS
              </motion.span>
              
              <h2 className="massive-text text-center">Visionary Events. <br/><span className="text-italic">Exceptional Hospitality.</span></h2>
              <div className="cta-separator"></div>
              
              <p className="editorial-text text-center mt-8">
                From luxury event management and hospitality staffing to premium guest experiences, AMAN Parties delivers professional event solutions for hotels, corporate functions, weddings, and private celebrations across Dubai and the UAE.
              </p>
              
              <div className="flex-center mt-12">
                <Link to="/contact" className="btn btn-primary btn-large cta-magnetic-btn">
                  <span>Contact Us</span>
                  <FiArrowRight className="ml-2" />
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

export default AmanParties;
