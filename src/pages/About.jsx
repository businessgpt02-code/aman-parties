import { Helmet } from 'react-helmet-async';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './About.css';

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgParallax1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const imgParallax2 = useTransform(scrollYProgress, [0, 1], [-50, 150]);

  return (
    <div className="page-wrapper" ref={containerRef}>
      <Helmet>
        <title>Philosophy | APOS AMAN</title>
        <meta name="description" content="The philosophy and vision behind APOS AMAN's ultra-premium event design." />
      </Helmet>

      <section className="about-hero section">
        <div className="container">
          <motion.h1 
            className="massive-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            The <span className="text-italic">Philosophy.</span>
          </motion.h1>
        </div>
      </section>

      <section className="about-editorial section">
        <div className="container">
          <div className="editorial-grid">
            
            <div className="editorial-col-left">
              <motion.div 
                className="editorial-img-large"
                style={{ y: imgParallax1 }}
              >
                <img src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1200" alt="Editorial Story" />
              </motion.div>
              
              <motion.div 
                className="editorial-text-block mt-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
              >
                <h3>The Genesis</h3>
                <p>
                  Founded in the vibrant heart of the UAE, APOS AMAN emerged from a singular desire: to transcend traditional event management. We recognized a void in the landscape—a need for truly bespoke, narrative-driven experiences that rival high art.
                </p>
              </motion.div>
            </div>

            <div className="editorial-col-right">
              <motion.div 
                className="editorial-text-block drop-cap-block"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
              >
                <p>
                  <span className="drop-cap">W</span>e approach every commission not as a planner, but as an architect of memory. Our methodology combines rigorous logistical precision with avant-garde aesthetic vision. Every texture chosen, every lighting cue programmed, and every sonic wave curated is designed to evoke profound emotion.
                </p>
                <p className="mt-4">
                  We cater to a discerning clientele who understand that luxury is not loud; it is meticulously crafted, deeply personal, and entirely unforgettable.
                </p>
              </motion.div>

              <motion.div 
                className="editorial-img-small mt-8"
                style={{ y: imgParallax2 }}
              >
                <img src="https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=800" alt="Detail Shot" />
              </motion.div>
            </div>

          </div>
        </div>
      </section>
      
      <section className="about-vision section text-center">
        <div className="container">
          <h2 className="vision-text">
            "To be the definitive atelier for <span className="text-italic">celebratory</span> arts in the Middle East."
          </h2>
        </div>
      </section>
    </div>
  );
};

export default About;
