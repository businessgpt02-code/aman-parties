import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const servicesList = [
    {
      id: 'weddings',
      title: 'Matrimonial',
      subtitle: 'The Architecture of Romance',
      desc: 'We curate weddings that are intimate yet grandiose. From the floral installations that cascade from the ceiling to the bespoke monogrammed napkins, every detail is a love letter to the couple.',
      img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000'
    },
    {
      id: 'corporate',
      title: 'Corporate',
      subtitle: 'Elevated Brand Experiences',
      desc: 'Transforming galas, summits, and product launches into immersive brand narratives. We provide cutting-edge AV, structural staging, and seamless guest journey mapping.',
      img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=2000'
    },
    {
      id: 'private',
      title: 'Private',
      subtitle: 'Exclusive Gatherings',
      desc: 'For milestones that demand privacy and extreme luxury. Superyacht parties, desert oasis dinners, and Gatsby-esque soirees tailored for the elite.',
      img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2000'
    }
  ];

  return (
    <div className="page-wrapper">
      <Helmet>
        <title>Disciplines | APOS AMAN</title>
        <meta name="description" content="Our disciplines: Matrimonial, Corporate, and Private luxury events." />
      </Helmet>

      {/* Intro */}
      <section className="services-intro section">
        <div className="container">
          <motion.h1 
            className="massive-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            Our <span className="text-italic">Disciplines.</span>
          </motion.h1>
        </div>
      </section>

      {/* Immersive Sticky Sections */}
      <div className="services-immersive-container">
        {servicesList.map((service, index) => (
          <section className="immersive-section" key={service.id} id={service.id}>
            <div className="immersive-bg">
              <img src={service.img} alt={service.title} />
              <div className="immersive-overlay"></div>
            </div>
            
            <div className="container immersive-content">
              <div className="immersive-text-box glass-panel">
                <span className="immersive-index">0{index + 1}</span>
                <h2>{service.title}</h2>
                <h3 className="immersive-subtitle">{service.subtitle}</h3>
                <p>{service.desc}</p>
                <Link to="/contact" className="btn btn-outline mt-4">Commission Event</Link>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Services;
