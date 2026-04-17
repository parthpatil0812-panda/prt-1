import { motion } from 'framer-motion';

const About = ({ data }) => {
  return (
    <section id="about" className="section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="card"
      >
        <h2>{data.title}</h2>
        <p className="lead" style={{ marginTop: '1rem' }}>{data.short}</p>
        <p style={{ marginTop: '1.5rem', lineHeight: 1.85, color: 'var(--muted)' }}>{data.description}</p>
      </motion.div>
    </section>
  );
};

export default About;
