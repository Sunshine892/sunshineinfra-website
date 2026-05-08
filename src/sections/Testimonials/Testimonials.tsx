import { motion } from 'framer-motion';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Ramesh Kumar',
    role: 'Commercial Client',
    text: 'Sunshine Infrastructure Global handled our project with excellent planning, clear communication and quality execution.',
  },
  {
    name: 'Priya Reddy',
    role: 'Residential Client',
    text: 'The team understood our requirements perfectly and delivered a clean, premium and practical design.',
  },
  {
    name: 'Arun Varma',
    role: 'Business Owner',
    text: 'Very professional approach from discussion to completion. Their execution quality gave us strong confidence.',
  },
  {
    name: 'Meena Sharma',
    role: 'Interior Client',
    text: 'Our interiors were completed beautifully with proper finishing, material selection and attention to detail.',
  },
  {
    name: 'Kiran Patel',
    role: 'Project Consultant',
    text: 'A reliable team for construction and infrastructure work. They focus on quality, timeline and transparency.',
  },
  {
    name: 'Suresh Naidu',
    role: 'Villa Owner',
    text: 'The overall planning and site coordination were very smooth. We are happy with the final outcome.',
  },
  {
    name: 'Anitha Rao',
    role: 'Home Owner',
    text: 'They gave our space a modern look while keeping comfort and usability in mind.',
  },
  {
    name: 'Vikram Singh',
    role: 'Corporate Client',
    text: 'Professional team, premium finish and timely updates throughout the work. Highly recommended.',
  },
  {
    name: 'Lakshmi Devi',
    role: 'Residential Client',
    text: 'They managed the complete process with patience and quality. The result looks elegant and strong.',
  },
  {
    name: 'Rahul Mehta',
    role: 'Developer',
    text: 'Their commitment to quality and project clarity makes them a dependable infrastructure partner.',
  },
];

function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={styles.heading}>
        <span>Client Testimonials</span>

        <h2>Trusted By Clients For Quality And Commitment.</h2>

        <p>
          Real experiences from clients who value professional planning, premium
          execution and transparent communication.
        </p>
      </div>

      <div className={styles.marqueeWrapper}>
        <div className={styles.marqueeTrack}>
          {[...testimonials, ...testimonials].map((item, index) => (
            <motion.div
              className={styles.card}
              key={`${item.name}-${index}`}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <div className={styles.quote}>“</div>

              <p>{item.text}</p>

              <div className={styles.profile}>
                <div className={styles.avatar}>{item.name.charAt(0)}</div>

                <div>
                  <h3>{item.name}</h3>
                  <span>{item.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
