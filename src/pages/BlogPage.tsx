import Footer from '../components/Footer/Footer';
import PageBanner from '../components/PageBanner/PageBanner';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';
import CTASection from '../components/ui/CTASection/CTASection';
import PrimaryButton from '../components/ui/PrimaryButton/PrimaryButton';
import Reveal from '../components/ui/Reveal/Reveal';
import SectionHeading from '../components/ui/SectionHeading/SectionHeading';

import styles from './BlogPage.module.css';

const blogs = [
  {
    tag: 'Construction',
    title: 'Modern Infrastructure Trends Shaping Future Development',
    description:
      'Explore how modern planning, sustainability and smart construction methods are transforming infrastructure projects.',
  },
  {
    tag: 'Architecture',
    title: 'Importance Of Quality Planning In Construction Projects',
    description:
      'Understand why professional planning and execution play a critical role in successful infrastructure delivery.',
  },
  {
    tag: 'Development',
    title: 'How Sustainable Infrastructure Creates Long-Term Value',
    description:
      'Learn how responsible development strategies improve efficiency, durability and project sustainability.',
  },
];

function BlogPage() {
  return (
    <>
      <PageBanner
        tag="Blog & Insights"
        title="Industry Insights, Infrastructure Updates And Expert Knowledge."
        description="Read construction, infrastructure and development insights from Sunshine Infrastructure Global."
      />

      <main className={styles.blogPage}>
        <section className={styles.heroSection}>
          <div className="container">
            <Reveal className={styles.heroContent}>
              <SectionHeading
                label="Latest Insights"
                title="Infrastructure, Construction And Development Perspectives."
                description="Stay updated with industry insights, project planning knowledge, modern infrastructure trends and construction-focused updates from Sunshine Infrastructure Global."
              />
            </Reveal>
          </div>
        </section>

        <section className={styles.featuredSection}>
          <div className="container">
            <Reveal className={styles.featuredCard} scale>
              <div className={styles.featuredContent}>
                <div className={styles.badge}>Featured Article</div>

                <h2>
                  The Future Of Smart Infrastructure And Modern Construction.
                </h2>

                <p>
                  Modern infrastructure development is rapidly evolving with
                  better planning methods, sustainability-focused execution and
                  advanced construction technologies that improve long-term
                  project efficiency and reliability.
                </p>

                <PrimaryButton to="/contact" variant="light">
                  Explore More
                </PrimaryButton>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.gridSection}>
          <div className={`container ${styles.grid}`}>
            {blogs.map((blog, index) => (
              <Reveal
                key={blog.title}
                className={styles.blogCard}
                delay={index * 0.12}
              >
                <article>
                  <div className={styles.imagePlaceholder}></div>

                  <div className={styles.cardContent}>
                    <div className={styles.cardTag}>{blog.tag}</div>

                    <h3>{blog.title}</h3>

                    <p>{blog.description}</p>

                    <a href="/contact" className={styles.cardLink}>
                      Read Article →
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <CTASection
          title="Need Expert Guidance For Your Next Infrastructure Project?"
          description="Connect with Sunshine Infrastructure Global for construction planning, infrastructure execution and project development support."
          primaryLabel="Contact Our Team"
          primaryTo="/contact"
          secondaryLabel="View Projects"
          secondaryTo="/projects"
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default BlogPage;
