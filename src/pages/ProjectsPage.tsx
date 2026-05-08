import Footer from '../components/Footer/Footer';
import PageBanner from '../components/PageBanner/PageBanner';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';
import InfoCard from '../components/ui/InfoCard/InfoCard';
import Reveal from '../components/ui/Reveal/Reveal';
import SectionHeading from '../components/ui/SectionHeading/SectionHeading';

import project1 from '../assets/projects/project-1.jpg';
import project2 from '../assets/projects/project-2.jpg';
import project3 from '../assets/projects/project-3.jpg';

import styles from './ProjectsPage.module.css';
import CTASection from '../components/ui/CTASection/CTASection';

const projects = [
  {
    image: project1,
    status: 'Completed',
    title: 'Residential Infrastructure Development',
    description:
      'Modern residential development project executed with premium planning, quality materials and efficient construction management.',
    tags: ['Construction', 'Residential', 'Infrastructure'],
  },
  {
    image: project2,
    status: 'Ongoing',
    title: 'Commercial Building Project',
    description:
      'Large-scale commercial infrastructure project focused on modern architecture and long-term structural durability.',
    tags: ['Commercial', 'Planning', 'Execution'],
  },
  {
    image: project3,
    status: 'Completed',
    title: 'Urban Development Project',
    description:
      'Infrastructure-focused urban development project designed to support sustainable and organized future growth.',
    tags: ['Urban', 'Development', 'Management'],
  },
];

function ProjectsPage() {
  return (
    <>
      <PageBanner
        tag="Our Projects"
        title="Delivering Modern Infrastructure Projects With Precision."
        description="Explore our completed and ongoing infrastructure developments built with quality execution, responsible planning and long-term value."
      />

      <main className={styles.projectsPage}>
        <section className={styles.introSection}>
          <div className="container">
            <Reveal className={styles.introContent}>
              <SectionHeading
                label="Project Portfolio"
                title="Premium Construction And Infrastructure Developments."
                description="Sunshine Infrastructure Global focuses on delivering modern construction and infrastructure projects with strong execution standards, responsible planning and long-term development value."
              />
            </Reveal>
          </div>
        </section>

        <section className={`section ${styles.projectsSection}`}>
          <div className={`container ${styles.projectsGrid}`}>
            {projects.map((project, index) => (
              <InfoCard key={project.title} delay={index * 0.12}>
                <article>
                  <div className={styles.imageBox}>
                    <img src={project.image} alt={project.title} />

                    <div className={styles.badge}>{project.status}</div>
                  </div>

                  <div className={styles.cardContent}>
                    <h2>{project.title}</h2>

                    <p>{project.description}</p>

                    <div className={styles.metaRow}>
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </InfoCard>
            ))}
          </div>
        </section>

        <CTASection
          title="Looking For A Trusted Infrastructure Development Partner?"
          description="We focus on quality-driven construction, transparent execution and long-term infrastructure planning designed for modern development requirements."
          primaryLabel="Contact Us"
          primaryTo="/contact"
          secondaryLabel="View Completed Projects"
          secondaryTo="/projects/completed"
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default ProjectsPage;
