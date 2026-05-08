import styles from './SectionHeading.module.css';

type SectionHeadingProps = {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
};

function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`
        ${styles.wrapper}
        ${styles[align]}
        ${light ? styles.light : ''}
      `}
    >
      {label && <span className={styles.label}>{label}</span>}

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}

export default SectionHeading;
