import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import MainLayout from './layouts/MainLayout/MainLayout';

import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import CompletedProjectsPage from './pages/CompletedProjectsPage';
import ContactPage from './pages/ContactPage';
import FounderPage from './pages/FounderPage';
import HomePage from './pages/HomePage';
import OngoingProjectsPage from './pages/OngoingProjectsPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import VisionMissionPage from './pages/VisionMissionPage';
import ScrollToTopButton from './components/ScrollToTopButton/ScrollToTopButton';

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [location.pathname]);

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{
            duration: 0.35,
            ease: 'easeOut',
          }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />

            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/founder" element={<FounderPage />} />
            <Route
              path="/about/vision-mission"
              element={<VisionMissionPage />}
            />

            <Route path="/services" element={<ServicesPage />} />

            <Route path="/projects" element={<ProjectsPage />} />
            <Route
              path="/projects/completed"
              element={<CompletedProjectsPage />}
            />
            <Route path="/projects/ongoing" element={<OngoingProjectsPage />} />

            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <ScrollToTopButton />
    </MainLayout>
  );
}

export default App;
