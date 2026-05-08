import Footer from '../components/Footer/Footer';
import PageBanner from '../components/PageBanner/PageBanner';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';

import InfoCard from '../components/ui/InfoCard/InfoCard';
import SectionShell from '../components/ui/SectionShell/SectionShell';

import project1 from '../assets/projects/project-1.jpg';
import project2 from '../assets/projects/project-2.jpg';
import project3 from '../assets/projects/project-3.jpg';

import styles from './CompletedProjectsPage.module.css';

const completedProjects = [
  {
    image: project1,
    title: 'Residential Infrastructure Development',
    description:
      'Modern residential construction project completed with quality-driven execution and efficient planning.',
    tags: ['Completed', 'Residential', 'Construction'],
  },
  {
    image: project2,
    title: 'Commercial Development Project',
    description:
      'Premium commercial infrastructure project delivered with modern architectural standards.',
    tags: ['Completed', 'Commercial', 'Architecture'],
  },
  {
    image: project3,
    title: 'Urban Infrastructure Project',
    description:
      'Urban infrastructure development completed with long-term sustainability and structural quality.',
    tags: ['Completed', 'Urban', 'Infrastructure'],
  },
];

function CompletedProjectsPage() {
  return (
    <>
      <PageBanner
        tag="Completed Projects"
        title="Successfully Delivered Infrastructure Projects."
        description="Explore completed projects delivered with quality construction, professional planning and timely execution."
      />

      <main>
        <SectionShell containerClassName={styles.projectsGrid}>
          {completedProjects.map((project, index) => (
            <InfoCard key={project.title} delay={index * 0.12}>
              <article>
                <div className={styles.imageBox}>
                  <img src={project.image} alt={project.title} />

                  <div className={styles.badge}>Completed</div>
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
        </SectionShell>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default CompletedProjectsPage;
