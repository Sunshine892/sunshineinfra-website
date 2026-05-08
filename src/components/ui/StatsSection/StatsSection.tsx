import Reveal from '../Reveal/Reveal';
import SectionHeading from '../SectionHeading/SectionHeading';
import styles from './StatsSection.module.css';

type StatItem = {
  value: string;
  label: string;
  description?: string;
};

type StatsSectionProps = {
  label?: string;
  title?: string;
  description?: string;
  stats: StatItem[];
  light?: boolean;
};

function StatsSection({
  label,
  title,
  description,
  stats,
  light = false,
}: StatsSectionProps) {
  return (
    <section className={`${styles.statsSection} ${light ? styles.light : ''}`}>
      <div className="container">
        {title && (
          <Reveal className={styles.heading}>
            <SectionHeading
              label={label}
              title={title}
              description={description}
              align="center"
              light={light}
            />
          </Reveal>
        )}

        <div className={styles.grid}>
          {stats.map((stat, index) => (
            <Reveal
              key={`${stat.value}-${stat.label}`}
              className={styles.card}
              delay={index * 0.1}
            >
              <h3>{stat.value}</h3>
              <h4>{stat.label}</h4>
              {stat.description && <p>{stat.description}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
