import { motion } from 'framer-motion';

import Footer from '../components/Footer/Footer';
import PageBanner from '../components/PageBanner/PageBanner';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';

import Reveal from '../components/ui/Reveal/Reveal';
import SectionHeading from '../components/ui/SectionHeading/SectionHeading';
import StatsSection from '../components/ui/StatsSection/StatsSection';

import aboutImage from '../assets/about-page/about-main.png';

import styles from './AboutPage.module.css';
import InfoCard from '../components/ui/InfoCard/InfoCard';

const highlights = [
  'Quality-focused execution',
  'Transparent project communication',
  'Modern planning and design approach',
  'Long-term infrastructure value',
];

const whyCards = [
  {
    title: 'Professional Planning',
    text: 'Every project starts with clear understanding, practical planning and proper execution strategy.',
  },
  {
    title: 'Quality Execution',
    text: 'We focus on strong construction standards, finishing quality and reliable project delivery.',
  },
  {
    title: 'Transparent Process',
    text: 'Clients receive clear communication, updates and dependable coordination throughout the project.',
  },
];

const stats = [
  {
    value: '10+',
    label: 'Years Of Experience',
    description:
      'Focused on modern infrastructure planning and construction excellence.',
  },
  {
    value: '50+',
    label: 'Projects Delivered',
    description:
      'Successfully completed residential and commercial developments.',
  },
  {
    value: '100%',
    label: 'Quality Commitment',
    description:
      'Strong focus on execution standards, transparency and reliability.',
  },
  {
    value: '24/7',
    label: 'Client Support',
    description:
      'Dedicated communication and project assistance for every client.',
  },
];

function AboutPage() {
  return (
    <>
      <PageBanner
        tag="About Sunshine Infrastructure Global"
        title="Building Trust Through Quality Infrastructure."
        description="We focus on construction, architecture and infrastructure solutions with modern execution standards, transparency and long-term reliability."
      />

      <main className={styles.aboutPage}>
        <section className={`section ${styles.intro}`}>
          <div className={`container ${styles.introGrid}`}>
            <Reveal className={styles.content}>
              <SectionHeading
                label="Who We Are"
                title="Premium Construction, Architecture And Infrastructure Solutions."
                description="Sunshine Infrastructure Global delivers modern construction, architectural planning, interior and infrastructure development services with a strong focus on quality, professionalism and dependable execution."
              />

              <p className={styles.secondParagraph}>
                Our work approach is built around clear planning, practical
                design, responsible material selection, transparent coordination
                and timely delivery. We aim to create spaces that are strong,
                functional, visually refined and valuable for the long term.
              </p>

              <div className={styles.highlights}>
                {highlights.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal className={styles.imageBox} direction="right">
              <img
                src={aboutImage}
                alt="Sunshine Infrastructure Global project"
              />
            </Reveal>
          </div>
        </section>

        <StatsSection
          label="Our Expertise"
          title="Driven By Quality, Planning And Modern Infrastructure Vision."
          description="We focus on responsible execution, strong construction standards and dependable project delivery tailored for long-term value."
          stats={stats}
        />

        <section className={styles.whySection}>
          <div className={`container ${styles.whyInner}`}>
            <Reveal>
              <SectionHeading
                label="Why Choose Us"
                title="Driven By Planning, Quality And Client Trust."
                align="center"
              />
            </Reveal>

            <div className={styles.cards}>
              {whyCards.map((card, index) => (
                <InfoCard key={card.title} delay={index * 0.1}>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </InfoCard>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default AboutPage;
