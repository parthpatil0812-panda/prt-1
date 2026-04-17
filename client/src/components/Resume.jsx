import { motion } from 'framer-motion';

const Resume = ({ resume }) => {
  return (
    <section id="resume" className="section">
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <h2>Resume</h2>
        <p className="lead" style={{ marginTop: '1rem' }}>{resume.description}</p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a className="button" href={resume.link} target="_blank" rel="noreferrer">
            Download Resume
          </a>
          <a className="button" href={resume.link} target="_blank" rel="noreferrer" style={{ background: 'transparent', color: 'var(--text)', border: '1px solid var(--border)' }}>
            View PDF
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Resume;
