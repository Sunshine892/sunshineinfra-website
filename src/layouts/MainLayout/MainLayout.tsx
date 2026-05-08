import type { ReactNode } from 'react';
import Header from '../../components/Header/Header';
import styles from './MainLayout.module.css';

type MainLayoutProps = {
  children: ReactNode;
};

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className={styles.layout}>
      <Header />
      <main>{children}</main>
    </div>
  );
}

export default MainLayout;
