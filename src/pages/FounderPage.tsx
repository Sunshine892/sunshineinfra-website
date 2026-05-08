import { motion } from 'framer-motion';

import Footer from '../components/Footer/Footer';
import PageBanner from '../components/PageBanner/PageBanner';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';

import founderImage from '../assets/founder/founder-main.png';

import styles from './FounderPage.module.css';

const stats = [
  {
    number: '15+',
    title: 'Years Of Experience',
    description:
      'Delivering quality-focused infrastructure and construction solutions with consistency and professionalism.',
  },
  {
    number: '120+',
    title: 'Projects Managed',
    description:
      'Successfully contributing to residential, commercial and infrastructure developments.',
  },
  {
    number: '98%',
    title: 'Client Satisfaction',
    description:
      'Focused on long-term trust, transparent communication and premium execution quality.',
  },
  {
    number: '24/7',
    title: 'Project Commitment',
    description:
      'Dedicated planning, supervision and execution support throughout every project phase.',
  },
];

function FounderPage() {
  return (
    <>
      <PageBanner
        tag="CEO / Founder"
        title="Leadership With Vision And Responsibility."
        description="Meet the leadership behind Sunshine Infrastructure Global and its commitment to quality-driven infrastructure development."
      />

      <main className={styles.founderPage}>
        <section className={styles.heroSection}>
          <div className={`container ${styles.heroGrid}`}>
            <motion.div
              className={styles.imageWrapper}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className={styles.imageCard}>
                <img src={founderImage} alt="Founder" />
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.experienceNumber}>15+</div>

                <div className={styles.experienceText}>
                  Years of experience in construction, infrastructure and
                  project execution leadership.
                </div>
              </div>
            </motion.div>

            <motion.div
              className={styles.content}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className={styles.label}>Founder Message</span>

              <h2 className={styles.title}>
                Building Strong Foundations With Integrity And Vision.
              </h2>

              <p className={styles.description}>
                At Sunshine Infrastructure Global, we believe infrastructure is
                more than construction — it is about creating long-term value,
                trust and sustainable growth for communities and businesses.
              </p>

              <p className={styles.description}>
                Our leadership approach focuses on quality execution,
                transparency, innovation and responsible development. Every
                project reflects our commitment to precision planning, premium
                standards and client satisfaction.
              </p>

              <p className={styles.description}>
                With a forward-thinking mindset and dedication towards
                excellence, we continue to build projects that create meaningful
                impact and lasting infrastructure value.
              </p>

              <div className={styles.quoteBox}>
                <p className={styles.quoteText}>
                  “Great infrastructure is not only built with materials — it is
                  built with trust, responsibility and a long-term vision for
                  the future.”
                </p>

                <div className={styles.quoteAuthor}>
                  <h4>Founder & Managing Director</h4>

                  <span>Sunshine Infrastructure Global</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className={styles.statsSection}>
          <div className={`container ${styles.statsGrid}`}>
            {stats.map((item, index) => (
              <motion.div
                key={item.title}
                className={styles.statCard}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
              >
                <div className={styles.statNumber}>{item.number}</div>

                <h3 className={styles.statTitle}>{item.title}</h3>

                <p className={styles.statDescription}>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default FounderPage;
