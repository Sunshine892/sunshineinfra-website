import { motion } from 'framer-motion';
import { FiHome, FiGrid, FiLayers, FiTool } from 'react-icons/fi';

import Footer from '../components/Footer/Footer';
import PageBanner from '../components/PageBanner/PageBanner';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';

import styles from './ServicesPage.module.css';

const services = [
  {
    number: '01',
    icon: <FiHome />,
    title: 'Construction Services',
    description:
      'Comprehensive construction solutions focused on structural quality, efficient execution and long-term project durability.',
    features: [
      'Residential construction',
      'Commercial infrastructure',
      'Project supervision',
      'Quality-focused execution',
    ],
  },
  {
    number: '02',
    icon: <FiGrid />,
    title: 'Architecture Planning',
    description:
      'Modern architectural planning and space development solutions designed with functionality and premium aesthetics.',
    features: [
      'Architectural layouts',
      'Planning consultation',
      'Space optimization',
      'Modern design concepts',
    ],
  },
  {
    number: '03',
    icon: <FiLayers />,
    title: 'Infrastructure Development',
    description:
      'Reliable infrastructure development services built with responsible planning and future-ready execution standards.',
    features: [
      'Infrastructure management',
      'Development planning',
      'Site coordination',
      'Execution monitoring',
    ],
  },
  {
    number: '04',
    icon: <FiTool />,
    title: 'Project Management',
    description:
      'Professional project management ensuring transparent coordination, timely execution and operational efficiency.',
    features: [
      'Workflow coordination',
      'Timeline management',
      'Vendor communication',
      'Progress monitoring',
    ],
  },
];

function ServicesPage() {
  return (
    <>
      <PageBanner
        tag="Our Services"
        title="Premium Infrastructure And Construction Solutions."
        description="We provide quality-focused construction, architecture and infrastructure services with modern execution standards and responsible project management."
      />

      <main className={styles.servicesPage}>
        <section className={styles.heroSection}>
          <div className="container">
            <motion.div
              className={styles.heroContent}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <span className={styles.label}>What We Deliver</span>

              <h1>
                Building Infrastructure Solutions With Quality And Precision.
              </h1>

              <p>
                Sunshine Infrastructure Global focuses on delivering premium
                construction and infrastructure solutions designed to meet
                modern development requirements with long-term reliability and
                responsible execution standards.
              </p>
            </motion.div>
          </div>
        </section>

        <section className={styles.servicesGridSection}>
          <div className={`container ${styles.servicesGrid}`}>
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className={styles.serviceCard}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
              >
                <div className={styles.serviceNumber}>{service.number}</div>

                <div className={styles.iconBox}>{service.icon}</div>

                <h2>{service.title}</h2>

                <p>{service.description}</p>

                <ul className={styles.featuresList}>
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className="container">
            <motion.div
              className={styles.ctaBox}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className={styles.ctaContent}>
                <h2>
                  Looking For Reliable Infrastructure And Construction Support?
                </h2>

                <p>
                  Partner with Sunshine Infrastructure Global for quality-driven
                  construction, planning and project execution solutions focused
                  on long-term value and professional delivery standards.
                </p>

                <a href="/contact" className={styles.ctaButton}>
                  Contact Our Team
                </a>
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

export default ServicesPage;
