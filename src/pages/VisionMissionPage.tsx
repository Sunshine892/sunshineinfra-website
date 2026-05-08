import { motion } from 'framer-motion';
import { FiTarget, FiEye } from 'react-icons/fi';

import Footer from '../components/Footer/Footer';
import PageBanner from '../components/PageBanner/PageBanner';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';

import styles from './VisionMissionPage.module.css';

const values = [
  {
    title: 'Quality Execution',
    description:
      'Delivering projects with premium construction standards and attention to detail.',
  },
  {
    title: 'Transparency',
    description:
      'Maintaining honest communication and responsible project coordination.',
  },
  {
    title: 'Innovation',
    description:
      'Applying modern planning methods and efficient infrastructure solutions.',
  },
  {
    title: 'Client Trust',
    description:
      'Building long-term relationships through reliability and consistent delivery.',
  },
];

const commitments = [
  'Modern infrastructure planning with long-term sustainability.',
  'Strong focus on safety, durability and execution standards.',
  'Responsible project management with transparent communication.',
];

function VisionMissionPage() {
  return (
    <>
      <PageBanner
        tag="Vision & Mission"
        title="Focused On Quality, Trust And Long-Term Growth."
        description="Our vision and mission define how we plan, execute and deliver infrastructure projects with responsibility and excellence."
      />

      <main className={styles.visionMissionPage}>
        <section className={styles.mainSection}>
          <div className="container">
            <div className={styles.topGrid}>
              <motion.div
                className={styles.featureCard}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <div className={styles.iconBox}>
                  <FiEye />
                </div>

                <h2>Our Vision</h2>

                <p>
                  To become a trusted infrastructure and construction brand
                  known for quality execution, responsible development and
                  long-term value creation.
                </p>

                <br />

                <p>
                  We aim to contribute towards modern infrastructure growth by
                  combining innovation, professionalism and sustainable project
                  practices.
                </p>
              </motion.div>

              <motion.div
                className={`${styles.featureCard} ${styles.featureCardDark}`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                viewport={{ once: true }}
              >
                <div className={styles.iconBox}>
                  <FiTarget />
                </div>

                <h2>Our Mission</h2>

                <p>
                  Our mission is to deliver premium construction and
                  infrastructure solutions through quality-driven execution,
                  transparent communication and efficient project management.
                </p>

                <br />

                <p>
                  We are committed to building projects that create lasting
                  impact while maintaining high standards of professionalism,
                  reliability and customer satisfaction.
                </p>
              </motion.div>
            </div>

            <motion.div
              className={styles.valuesHeader}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <span className={styles.label}>Core Values</span>

              <h2>
                Principles That Define Every Infrastructure Project We Deliver.
              </h2>

              <p>
                Our values guide how we approach planning, execution and client
                relationships while maintaining consistent quality standards.
              </p>
            </motion.div>

            <div className={styles.valuesGrid}>
              {values.map((item, index) => (
                <motion.div
                  key={item.title}
                  className={styles.valueCard}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  viewport={{ once: true }}
                >
                  <div className={styles.valueNumber}>{index + 1}</div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.commitmentSection}>
          <div className="container">
            <motion.div
              className={styles.commitmentBox}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className={styles.commitmentContent}>
                <h2>
                  Committed To Delivering Reliable And Future-Ready
                  Infrastructure.
                </h2>

                <p>
                  Sunshine Infrastructure Global focuses on creating projects
                  that combine structural quality, modern planning and long-term
                  development value for clients and communities.
                </p>

                <div className={styles.commitmentList}>
                  {commitments.map((item) => (
                    <div key={item} className={styles.commitmentItem}>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default VisionMissionPage;
