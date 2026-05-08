import { motion } from 'framer-motion';
import styles from './PageBanner.module.css';

type PageBannerProps = {
  tag: string;
  title: string;
  description: string;
};

function PageBanner({ tag, title, description }: PageBannerProps) {
  return (
    <section className={styles.banner}>
      <div className={`container ${styles.inner}`}>
        <motion.div
          initial={{ opacity: 0, y: 38 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span>{tag}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </motion.div>
      </div>
    </section>
  );
}

export default PageBanner;
