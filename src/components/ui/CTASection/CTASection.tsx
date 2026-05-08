import PrimaryButton from '../PrimaryButton/PrimaryButton';
import Reveal from '../Reveal/Reveal';
import styles from './CTASection.module.css';

type CTASectionProps = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryTo?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  secondaryHref?: string;
};

function CTASection({
  title,
  description,
  primaryLabel,
  primaryTo,
  primaryHref,
  secondaryLabel,
  secondaryTo,
  secondaryHref,
}: CTASectionProps) {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <Reveal className={styles.ctaBox} scale>
          <h2>{title}</h2>

          <p>{description}</p>

          <div className={styles.actions}>
            <PrimaryButton to={primaryTo} href={primaryHref} variant="light">
              {primaryLabel}
            </PrimaryButton>

            {secondaryLabel && (
              <PrimaryButton
                to={secondaryTo}
                href={secondaryHref}
                variant="secondary"
              >
                {secondaryLabel}
              </PrimaryButton>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default CTASection;
