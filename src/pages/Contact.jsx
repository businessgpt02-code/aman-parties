import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiMessageSquare, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Inquire | APOS AMAN</title>
        <meta name="description" content="Initiate a dialogue with APOS AMAN for your next luxury event." />
      </Helmet>

      <section className="contact-minimal section">
        <div className="container">
          <div className="contact-grid">
            
            <div className="contact-text-col">
              <motion.h1 
                className="massive-text"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
              >
                Let's <span className="text-italic">Talk.</span>
              </motion.h1>
              
              <motion.div 
                className="contact-info mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                <div className="info-block">
                  <span>General Inquiries</span>
                  <a href="mailto:info@amanparties.ae">info@amanparties.ae</a>
                </div>
                
                <div className="info-block mt-4">
                  <span>Direct Line</span>
                  <a href="tel:+971507652384">+971 50 765 2384</a>
                </div>

                <div className="info-block mt-4">
                  <span>Atelier</span>
                  <p>Satwa Star Building,<br/>Al Satwa, Dubai, UAE</p>
                </div>
              </motion.div>
            </div>

            <motion.div 
              className="contact-form-col"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              <form className="minimal-form">
                <div className="form-row">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-row">
                  <input type="email" placeholder="Email Address" required />
                </div>
                <div className="form-row">
                  <select required defaultValue="">
                    <option value="" disabled>Nature of Event</option>
                    <option value="matrimonial">Matrimonial</option>
                    <option value="corporate">Corporate</option>
                    <option value="private">Private Gathering</option>
                  </select>
                </div>
                <div className="form-row">
                  <textarea rows="4" placeholder="Brief Details..." required></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary no-hover mt-4">Submit Inquiry</button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      <section className="contact-map-section">
        <a 
          href="https://www.google.com/maps/dir//Aman+Parties+Organizers+Services+L.L.C,+Satwa+star+building+-+SH+31+-+Al+Satwa+-+Dubai/@25.2309515,55.2797821,17z" 
          target="_blank" 
          rel="noopener noreferrer"
          className="map-link-overlay"
        >
          <div className="map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d28863.19780785748!2d55.3680896!3d25.273958399999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x3e5f43803d3833a3%3A0x7589a652e5bc14b7!2sAman%20Parties%20Organizers%20Services%20L.L.C%2C%20Satwa%20star%20building%20-%20SH%2031%20-%20Al%20Satwa%20-%20Dubai!3m2!1d25.2309515!2d55.2797821!5e0!3m2!1sen!2sae!4v1778406168512!5m2!1sen!2sae" 
              width="100%" 
              height="450" 
              style={{ border: 0, pointerEvents: 'none' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="AJC Office Location"
            ></iframe>
            <div className="map-hint">Click to View on Google Maps</div>
          </div>
        </a>
      </section>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/971507652384" 
        className="whatsapp-float" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
};

export default Contact;
