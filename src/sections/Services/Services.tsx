import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Services.module.css';

const services = [
  {
    number: '01',
    title: 'Civil Construction',
    description:
      'End-to-end construction solutions with strong planning, quality materials and reliable execution.',
  },
  {
    number: '02',
    title: 'Architecture Planning',
    description:
      'Modern architectural concepts focused on space, functionality, aesthetics and long-term value.',
  },
  {
    number: '03',
    title: 'Interior Design',
    description:
      'Premium interior solutions for residential, commercial and corporate spaces.',
  },
  {
    number: '04',
    title: 'Infrastructure Development',
    description:
      'Professional infrastructure execution with a focus on durability, safety and timely delivery.',
  },
];

function Services() {
  return (
    <section className={styles.services}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.heading}>
          <span>Our Services</span>
          <h2>Integrated Solutions For Modern Infrastructure Needs.</h2>
          <p>
            From concept planning to final execution, we deliver dependable
            services for construction, architecture and interiors.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div
              className={styles.card}
              key={service.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <div className={styles.number}>{service.number}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>

        <div className={styles.buttonWrap}>
          <Link to="/services" className={styles.viewButton}>
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;
