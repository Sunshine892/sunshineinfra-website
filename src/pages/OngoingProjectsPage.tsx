import { useEffect, useState } from 'react';

import Footer from '../components/Footer/Footer';
import PageBanner from '../components/PageBanner/PageBanner';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';

import InfoCard from '../components/ui/InfoCard/InfoCard';
import SectionShell from '../components/ui/SectionShell/SectionShell';

import { getProjectsByStatus, type Project } from '../services/projectsService';

import styles from './OngoingProjectsPage.module.css';

function OngoingProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjectsByStatus('ongoing');
        setProjects(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  return (
    <>
      <PageBanner
        tag="Ongoing Projects"
        title="Projects Currently Under Execution."
        description="Take a look at our ongoing construction and infrastructure developments currently in progress."
      />

      <main>
        <SectionShell containerClassName={styles.projectsGrid}>
          {loading ? (
            <div className={styles.emptyState}>Loading ongoing projects...</div>
          ) : projects.length === 0 ? (
            <div className={styles.emptyState}>
              No ongoing projects available right now.
            </div>
          ) : (
            projects.map((project, index) => (
              <InfoCard key={project.id} delay={index * 0.12}>
                <article>
                  <div className={styles.imageBox}>
                    {project.cover_image && (
                      <img src={project.cover_image} alt={project.title} />
                    )}

                    <div className={styles.badge}>Ongoing</div>
                  </div>

                  <div className={styles.cardContent}>
                    <h2>{project.title}</h2>

                    <p>{project.short_description}</p>

                    <div className={styles.metaRow}>
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </InfoCard>
            ))
          )}
        </SectionShell>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default OngoingProjectsPage;
