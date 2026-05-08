import Footer from '../components/Footer/Footer';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';
import StatsSection from '../components/ui/StatsSection/StatsSection';

import AboutPreview from '../sections/AboutPreview/AboutPreview';
import Hero from '../sections/Hero/Hero';
import ProjectsPreview from '../sections/ProjectsPreview/ProjectsPreview';
import Services from '../sections/Services/Services';
import Testimonials from '../sections/Testimonials/Testimonials';

const stats = [
  {
    value: '10+',
    label: 'Years Of Experience',
    description:
      'Focused on modern infrastructure planning and construction excellence.',
  },
  {
    value: '50+',
    label: 'Projects Delivered',
    description:
      'Successfully completed residential and commercial developments.',
  },
  {
    value: '100%',
    label: 'Quality Commitment',
    description:
      'Strong focus on execution standards, transparency and reliability.',
  },
  {
    value: '24/7',
    label: 'Client Support',
    description:
      'Dedicated communication and project assistance for every client.',
  },
];

function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />

      <StatsSection
        label="Why Choose Us"
        title="Trusted Infrastructure And Construction Expertise."
        description="Sunshine Infrastructure Global focuses on quality construction, responsible planning and long-term development value for modern infrastructure projects."
        stats={stats}
      />

      <Services />
      <ProjectsPreview />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default HomePage;
