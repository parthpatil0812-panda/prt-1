import { motion } from 'framer-motion';

const Hero = ({ data }) => {
  return (
    <section id="home" className="section">
      <div className="section-content grid-2 hero-grid">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-copy"
        >
          <p className="small-text">Hello, I am</p>
          <h1>{data.name}</h1>
          <h3 style={{ color: 'var(--primary)' }}>{data.title}</h3>
          <p className="lead" style={{ marginTop: '1.5rem' }}>{data.tagline}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-visual"
        >
          <div className="card hero-image-card">
            <div className="hero-avatar-frame">
              <img src={data.profile} alt="Parth Patil" className="hero-avatar hero-avatar-wave" />
            </div>
            <p className="small-text" style={{ marginTop: '1rem' }}>Driven B.Tech student focused on crafting modern user experiences.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
