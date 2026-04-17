import { motion } from 'framer-motion';

const Projects = ({ projects }) => {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="section-content" style={{ marginTop: '2rem' }}>
        <div className="grid-3">
          {projects.map((project) => (
            <motion.article
              key={project.name}
              className="card"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <h3>{project.name}</h3>
              <p style={{ margin: '1rem 0', color: 'var(--muted)', lineHeight: 1.8 }}>{project.description}</p>
              <p className="small-text">Tech: {project.tech}</p>
              <div className="project-actions">
                <a className="button button-outline" href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
