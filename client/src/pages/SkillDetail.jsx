import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const SkillDetail = ({ skillDetails }) => {
  const { category } = useParams();
  const detail = skillDetails[category];

  if (!detail) {
    return (
      <section className="section">
        <div className="card">
          <h2>Skill category not found</h2>
          <p className="small-text">Please return to the skills section and choose a valid skill card.</p>
          <Link to="/" className="button" style={{ marginTop: '1.5rem' }}>
            Back Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="card"
      >
        <Link to="/" className="small-text" style={{ display: 'inline-block', marginBottom: '1rem' }}>
          ← Back to home
        </Link>
        <h2>{detail.title}</h2>
        <p className="lead" style={{ marginTop: '1rem' }}>{detail.summary}</p>
        <div className="section-content" style={{ marginTop: '2rem' }}>
          <div className="card" style={{ background: 'rgba(255, 255, 255, 0.04)', borderColor: 'rgba(255,255,255,0.1)' }}>
            <h3>Learning Summary</h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginTop: '1rem' }}>{detail.details}</p>
            <ul style={{ marginTop: '1.25rem', paddingLeft: '1.25rem', color: 'var(--muted)', lineHeight: 1.8 }}>
              {detail.bullets?.map((bullet, index) => (
                <li key={index} style={{ marginBottom: '0.75rem' }}>{bullet}</li>
              ))}
            </ul>
          </div>
          <div className="card" style={{ background: 'rgba(255, 255, 255, 0.04)', borderColor: 'rgba(255,255,255,0.1)' }}>
            <h3>Skill Learning Details</h3>
            <ul style={{ marginTop: '1rem', display: 'grid', gap: '1rem' }}>
              {detail.skills.map((item) => (
                <li key={item.name} style={{ listStyle: 'none' }}>
                  <strong>{item.name}</strong>
                  <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem', color: 'var(--muted)', lineHeight: 1.7 }}>
                    <li><strong>When:</strong> {item.when}</li>
                    <li><strong>How:</strong> {item.how}</li>
                    <li><strong>From:</strong> {item.from}</li>
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default SkillDetail;
