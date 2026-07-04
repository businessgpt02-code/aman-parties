import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiSettings, FiZap, FiLayout, FiMaximize, FiDroplet, FiTool, FiArrowUpRight, FiSearch, FiCalendar, FiCheckCircle, FiShield } from 'react-icons/fi';
import './Afruja.css';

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

const Afruja = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [
    '/afruja/herosection1.png',
    '/afruja/herosection2.png',
    '/afruja/herosection3.png',
    '/afruja/herosection4.png'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="afruja-wrapper">
      <Helmet>
        <title>Afruja Rafa Technical Services | Construction & Maintenance Excellence UAE</title>
        <meta name="description" content="Delivering reliable construction, maintenance, technical, and facility support solutions across Dubai and the UAE with quality workmanship." />
      </Helmet>

      {/* Hero Section */}
      <section className="section afruja-hero">
        <div className="container">
          <motion.div 
            className="afruja-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="massive-title">
              Afruja Rafa <br/>
              <span className="text-italic">Technical Services</span>
            </h1>
            <p className="hero-desc editorial-text">
              Delivering reliable construction, maintenance, technical, and facility support solutions across Dubai and the UAE with quality workmanship, operational excellence, and trusted service standards.
            </p>
            <div className="hero-btn-group">
              <a href="#services" className="btn btn-primary no-hover">Explore Services</a>
              <Link to="/contact" className="btn btn-outline ml-4">Contact Us</Link>
            </div>
          </motion.div>
        </div>
        <div className="afruja-hero-bg">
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
      <section className="section about-afruja-section">
        <div className="container">
          <div className="grid-2-col items-center gap-12">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="section-tag">UAE’s Trusted Service Partner</span>
              <h2 className="section-title mt-4">Reliable Technical & <br/><span className="text-italic">Maintenance Solutions</span></h2>
              <div className="editorial-text mt-4 space-y-6">
                <p>
                  Afruja Rafa Technical Services is a UAE-based company specializing in construction support, technical maintenance, power supply solutions, flooring works, cleaning services, and property maintenance.
                </p>
                <p>
                  We provide dependable and efficient solutions for residential, commercial, hospitality, and industrial projects, ensuring every task is executed with precision, professionalism, and attention to detail.
                </p>
                <p>
                  Our experienced workforce and technical expertise allow us to handle projects of varying scales while maintaining high-quality standards and timely delivery.
                </p>
              </div>
            </motion.div>
            <motion.div 
              className="about-afruja-img-wrap"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <img src="/afruja/next1.png" alt="Technical Maintenance UAE" className="img-rounded" />
              <div className="img-overlay-accent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MVV Section - UNIQUE APERTURE SPLIT */}
      <section className="section mvv-aperture-section" id="vision">
        <div className="mvv-aperture-split">
          {/* Mission Panel */}
          <motion.div 
            className="aperture-panel mission-panel"
            whileHover="hover"
            initial="initial"
          >
            <div className="aperture-bg-image">
              <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1500" alt="Technical Mission" />
            </div>
            <div className="aperture-overlay"></div>
            <div className="aperture-content">
              <div className="aperture-index">01</div>
              <div className="aperture-title-group">
                <span className="aperture-tag">STRATEGY</span>
                <h2 className="aperture-title">MISSION</h2>
              </div>
              <motion.div 
                className="aperture-reveal-text"
                variants={{
                  initial: { opacity: 0, y: 20 },
                  hover: { opacity: 1, y: 0 }
                }}
              >
                <p>To provide dependable technical and maintenance solutions that ensure safety, quality, efficiency, and long-term value for our clients through meticulous engineering and operational mastery.</p>
                <div className="aperture-line"></div>
              </motion.div>
            </div>
          </motion.div>

          {/* Vision Panel */}
          <motion.div 
            className="aperture-panel vision-panel"
            whileHover="hover"
            initial="initial"
          >
            <div className="aperture-bg-image">
              <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1500" alt="Technical Vision" />
            </div>
            <div className="aperture-overlay"></div>
            <div className="aperture-content">
              <div className="aperture-index">02</div>
              <div className="aperture-title-group">
                <span className="aperture-tag">EVOLUTION</span>
                <h2 className="aperture-title">VISION</h2>
              </div>
              <motion.div 
                className="aperture-reveal-text"
                variants={{
                  initial: { opacity: 0, y: 20 },
                  hover: { opacity: 1, y: 0 }
                }}
              >
                <p>To become the gold standard in technical services and facility support across the UAE, driving progress through innovation, unbreakable reliability, and world-class excellence.</p>
                <div className="aperture-line"></div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="container mt-12">
          <div className="principles-header text-center mb-16">
            <h2 className="section-title">Core <span className="text-italic">Principles.</span></h2>
          </div>
          <div className="principles-grid-refined">
            {['Quality Workmanship', 'Reliability', 'Safety & Compliance', 'Professionalism', 'Efficiency', 'Customer Commitment'].map((value, idx) => (
              <div key={idx} className="refined-principle-item">
                <div className="item-dot"></div>
                <h4>{value}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-afruja-section" id="services">
        <div className="container">
          <div className="services-header-centered text-center mb-24">
            <span className="section-tag">Service Portfolio</span>
            <h2 className="massive-title mt-4">Our <span className="text-italic">Services</span></h2>
            <p className="editorial-text opacity-70 mt-4 mx-auto max-w-editorial">
              Comprehensive construction, maintenance, and technical support services tailored for residential, commercial, hospitality, and industrial properties.
            </p>
          </div>

          <div className="afruja-service-matrix">
            {[
              { 
                title: 'Construction Services', 
                desc: 'Professional construction support solutions for residential, commercial, and infrastructure projects.',
                icon: <FiSettings />,
                num: '01'
              },
              { 
                title: 'Main Power Supply', 
                desc: 'Reliable electrical and main power supply solutions for various facilities and projects.',
                icon: <FiZap />,
                num: '02'
              },
              { 
                title: 'Tiles & Flooring', 
                desc: 'Premium tile installation and surface solutions executed with precision craftsmanship.',
                icon: <FiLayout />,
                num: '03'
              },
              { 
                title: 'Interlock & Pavement', 
                desc: 'Durable interlock installation and paving solutions for outdoor and landscape developments.',
                icon: <FiMaximize />,
                num: '04'
              },
              { 
                title: 'Cleaning Services', 
                desc: 'Professional residential and post-construction cleaning maintaining high standards.',
                icon: <FiDroplet />,
                num: '05'
              },
              { 
                title: 'Property Maintenance', 
                desc: 'Comprehensive solutions covering repairs, inspections, and operational building upkeep.',
                icon: <FiTool />,
                num: '06'
              }
            ].map((service, idx) => (
              <motion.div 
                className="service-matrix-card" 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="matrix-num">{service.num}</div>
                <div className="matrix-content">
                  <div className="matrix-icon-box">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
                <Link to="/contact" className="matrix-footer">
                  <span className="matrix-learn-more">EXPLORE SPECS</span>
                  <FiArrowUpRight className="matrix-arrow" />
                </Link>
                <div className="matrix-bg-pattern"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-afruja-section bg-secondary">
        <div className="container">
          <div className="why-trust-split">
            <div className="why-trust-sticky">
              <span className="section-tag">Unrivaled Expertise</span>
              <h2 className="section-title">Why Choose <br/><span className="text-italic">Afruja Rafa?</span></h2>
              <div className="trust-technical-scan">
                <div className="scan-line"></div>
                <div className="scan-nodes">
                  <div className="node"></div>
                  <div className="node"></div>
                  <div className="node"></div>
                </div>
              </div>
            </div>

            <div className="why-trust-content">
              {[
                { title: 'Skilled Technical Team', desc: 'Experienced professionals delivering reliable technical and maintenance solutions with years of industry mastery.' },
                { title: 'Quality & Precision', desc: 'Every project is executed with meticulous attention to detail, safety compliance, and long-term durability.' },
                { title: 'End-to-End Solutions', desc: 'From initial construction support to maintenance and cleaning, we provide total lifecycle service coverage.' },
                { title: 'Reliable Project Delivery', desc: 'Efficient execution and dependable operational support precisely tailored to meet your unique client requirements.' }
              ].map((item, idx) => (
                <motion.div 
                  className="trust-feature-block" 
                  key={idx}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                >
                  <div className="feature-header">
                    <span className="feature-num">0{idx + 1}</span>
                    <div className="trust-text-content">
                      <h3>{item.title}</h3>
                      <p className="editorial-text">{item.desc}</p>
                    </div>
                  </div>
                  <div className="feature-accent-line"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* Industries We Serve - UNIQUE VERTICAL SHOWCASE */}
      <section className="section industries-afruja-section" id="sectors">
        <div className="container">
          <div className="industry-vertical-showcase">
            <div className="industry-static-col">
              <span className="section-tag">Strategic Sectors</span>
              <h2 className="section-title mt-4">Supporting Multiple <br/><span className="text-italic">Industries Across UAE</span></h2>
              <p className="editorial-text mt-4 opacity-70">
                Our technical expertise spans across the nation's most vital sectors, providing specialized support for complex infrastructure and high-standard environments.
              </p>
              <div className="industry-accent-line"></div>
            </div>
            
            <div className="industry-scroll-col">
              <div className="industry-vertical-marquee">
                {[
                  'Residential Properties', 'Commercial Buildings', 'Hospitality & Hotels',
                  'Restaurants & Cafes', 'Retail Spaces', 'Industrial Facilities', 'Corporate Offices',
                  'Residential Properties', 'Commercial Buildings', 'Hospitality & Hotels'
                ].map((industry, idx) => (
                  <div key={idx} className="industry-scroll-item">
                    <span className="item-num">/0{idx + 1}</span>
                    <span className="item-name">{industry}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-afruja-section">
        <div className="container">
          <div className="cta-box-premium">
            <span className="section-tag" style={{ display: 'block', textAlign: 'center', marginBottom: '2rem', opacity: 0.6 }}>TRUSTED TECHNICAL EXPERTISE</span>
            <h2 className="massive-title text-center">Professional Technical Services. <br/><span className="text-italic">Reliable Maintenance Solutions.</span></h2>
            <p className="editorial-text text-center mt-8 mx-auto max-w-editorial">
              Afruja Rafa Technical Services provides construction support, maintenance solutions, flooring works, power supply services, interlock installation, and cleaning services for residential, commercial, and hospitality properties across Dubai and the UAE.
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

export default Afruja;
