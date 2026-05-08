import { motion } from 'framer-motion';
import styles from './ProjectsPreview.module.css';

import project1 from '../../assets/projects/project-1.jpg';
import project2 from '../../assets/projects/project-2.jpg';
import project3 from '../../assets/projects/project-3.jpg';

const projects = [
  {
    image: project1,
    category: 'Commercial',
    title: 'Modern Commercial Infrastructure',
  },
  {
    image: project2,
    category: 'Residential',
    title: 'Premium Residential Development',
  },
  {
    image: project3,
    category: 'Interior',
    title: 'Corporate Interior Execution',
  },
];

function ProjectsPreview() {
  return (
    <section className={styles.projects}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.heading}>
          <span>Featured Projects</span>
          <h2>Designed And Delivered With Precision.</h2>
          <p>
            A glimpse of our construction, architecture and interior project
            capabilities.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <motion.div
              className={styles.card}
              key={project.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <img src={project.image} alt={project.title} />

              <div className={styles.overlay}>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <button>View Project</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsPreview;
