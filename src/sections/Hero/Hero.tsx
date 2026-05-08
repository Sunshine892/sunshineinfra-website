import { motion } from 'framer-motion';
import styles from './Hero.module.css';

import hero1 from '../../assets/hero/hero-1.jpg';
import hero2 from '../../assets/hero/hero-2.jpg';
import hero3 from '../../assets/hero/hero-3.jpg';

const heroImages = [hero1, hero2, hero3];

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.tag}>
            Civil • Construction • Architecture • Interior
          </span>

          <h1>
            Building Modern
            <br />
            Infrastructure With
            <span> Excellence</span>
          </h1>

          <p>
            Sunshine Infrastructure Global delivers premium construction,
            architecture and interior solutions with innovation, quality and
            trust.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryButton}>Explore Projects</button>
            <button className={styles.secondaryButton}>Contact Us</button>
          </div>
        </motion.div>

        <motion.div
          className={styles.imageCarousel}
          initial={{ opacity: 0, scale: 0.94, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className={styles.sliderTrack}>
            {[...heroImages, ...heroImages].map((image, index) => (
              <div className={styles.slide} key={index}>
                <img src={image} alt="Sunshine Infrastructure project" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
