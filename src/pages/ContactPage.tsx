import Footer from '../components/Footer/Footer';
import PageBanner from '../components/PageBanner/PageBanner';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';
import PrimaryButton from '../components/ui/PrimaryButton/PrimaryButton';
import Reveal from '../components/ui/Reveal/Reveal';
import SectionHeading from '../components/ui/SectionHeading/SectionHeading';

import styles from './ContactPage.module.css';

function ContactPage() {
  return (
    <>
      <PageBanner
        tag="Contact Us"
        title="Let’s Discuss Your Infrastructure Requirements."
        description="Connect with Sunshine Infrastructure Global for construction, infrastructure and project development enquiries."
      />

      <main className={styles.contactPage}>
        <section className={styles.heroSection}>
          <div className="container">
            <Reveal className={styles.heroContent}>
              <SectionHeading
                label="Get In Touch"
                title="Reliable Infrastructure And Construction Support Starts Here."
                description="Reach out to Sunshine Infrastructure Global for project discussions, infrastructure planning, construction support and development consultations tailored to your requirements."
              />
            </Reveal>
          </div>
        </section>

        <section className={styles.contactSection}>
          <div className={`container ${styles.contactGrid}`}>
            <Reveal className={styles.formCard} direction="left">
              <h2>Send Us A Message</h2>

              <p>
                Fill out the form below and our team will get back to you
                regarding your project requirements.
              </p>

              <form className={styles.form}>
                <div className={styles.inputRow}>
                  <input type="text" placeholder="Full Name" />
                  <input type="email" placeholder="Email Address" />
                </div>

                <div className={styles.inputRow}>
                  <input type="tel" placeholder="Phone Number" />
                  <input type="text" placeholder="Subject" />
                </div>

                <textarea placeholder="Tell us about your project requirements"></textarea>

                <PrimaryButton type="submit">Submit Enquiry</PrimaryButton>
              </form>
            </Reveal>

            <Reveal className={styles.infoCard} direction="right">
              <h2>Contact Information</h2>

              <p>
                You can connect with our team through the following contact
                details for project discussions and business enquiries.
              </p>

              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <h3>Corporate Office</h3>

                  <p>
                    Sun Shine Infra Projects,
                    <br />
                    Shop No: 409, 4th Floor,
                    <br />
                    Ray Chandini Complex,
                    <br />
                    Gandipet Road, Kokapet,
                    <br />
                    Hyderabad, Telangana - 500075
                  </p>
                </div>

                <div className={styles.infoItem}>
                  <h3>Registered Office</h3>

                  <p>
                    2nd Floor, 2-4-349,
                    <br />
                    Plot No. 380,
                    <br />
                    Sneha Puri Colony,
                    <br />
                    RK Puram, Rangareddy,
                    <br />
                    Telangana - 500035
                  </p>
                </div>

                <div className={styles.infoItem}>
                  <h3>Phone Number</h3>

                  <a href="tel:+919063555004">+91 90635 55004</a>
                  <br />
                  <a href="tel:+919701312945">+91 97013 12945</a>
                </div>

                <div className={styles.infoItem}>
                  <h3>Email Address</h3>

                  <a href="mailto:ssedhyd2017@gmail.com">
                    ssedhyd2017@gmail.com
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.mapSection}>
          <div className="container">
            <Reveal className={styles.mapBox}>
              <iframe
                src="https://www.google.com/maps?q=Ray%20Chandini%20Complex%20Kokapet%20Hyderabad&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sun Shine Infra Projects Location"
              ></iframe>
            </Reveal>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className="container">
            <Reveal className={styles.ctaBox} scale>
              <div className={styles.ctaContent}>
                <h2>
                  Looking For A Trusted Infrastructure Development Partner?
                </h2>

                <p>
                  Sunshine Infrastructure Global focuses on quality execution,
                  transparent communication and long-term infrastructure
                  development solutions tailored for modern projects.
                </p>

                <PrimaryButton
                  href="https://wa.me/919063555004"
                  target="_blank"
                  rel="noreferrer"
                  variant="light"
                >
                  Chat On WhatsApp
                </PrimaryButton>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default ContactPage;
