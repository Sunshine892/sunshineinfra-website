import type { ReactNode } from 'react';
import styles from './SectionShell.module.css';

type SectionShellProps = {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  variant?: 'white' | 'soft' | 'dark';
  spacing?: 'default' | 'compact' | 'none';
};

function SectionShell({
  children,
  className = '',
  containerClassName = '',
  variant = 'white',
  spacing = 'default',
}: SectionShellProps) {
  return (
    <section
      className={`
        ${styles.section}
        ${styles[variant]}
        ${styles[spacing]}
        ${className}
      `}
    >
      <div className={`container ${containerClassName}`}>{children}</div>
    </section>
  );
}

export default SectionShell;
