import type { ReactNode } from 'react';
import Reveal from '../Reveal/Reveal';
import styles from './InfoCard.module.css';

type InfoCardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
};

function InfoCard({
  children,
  className = '',
  hover = true,
  delay = 0,
}: InfoCardProps) {
  return (
    <Reveal
      delay={delay}
      className={`
        ${styles.card}
        ${hover ? styles.hover : ''}
        ${className}
      `}
    >
      {children}
    </Reveal>
  );
}

export default InfoCard;
