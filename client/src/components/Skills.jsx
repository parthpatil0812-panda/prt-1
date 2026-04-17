import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Skills = ({ skills }) => {
  const navigate = useNavigate();

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="section-content grid-3" style={{ marginTop: '2rem' }}>
        {Object.entries(skills).map(([category, list]) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="card"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(`/skills/${category}`)}
          >
            <h3 style={{ textTransform: 'capitalize' }}>{category}</h3>
            <ul style={{ marginTop: '1rem', display: 'grid', gap: '0.9rem' }}>
              {list.map((skill) => (
                <li key={skill} className="small-text">• {skill}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
