import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './AboutPreview.module.css';

import aboutImage from '../../assets/about/about-preview.jpg';

function AboutPreview() {
  return (
    <section className={styles.about}>
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className={styles.tag}>
            About Sunshine Infrastructure Global
          </span>

          <h2>
            Creating Reliable Spaces With Strong Planning, Quality Execution And
            Modern Design.
          </h2>

          <p>
            Sunshine Infrastructure Global focuses on civil construction,
            architectural planning, interiors and infrastructure development
            with a strong commitment to quality, transparency and long-term
            value.
          </p>

          <div className={styles.actions}>
            <Link to="/about" className={styles.primaryButton}>
              Know More About Us
            </Link>

            <Link to="/contact" className={styles.secondaryButton}>
              Discuss Your Project
            </Link>
          </div>
        </motion.div>

        <motion.div
          className={styles.visualSection}
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className={styles.imageWrapper}>
            <img src={aboutImage} alt="Sunshine Infrastructure" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutPreview;
