import styles from './Footer.module.css';
import logo from '../../assets/logo.png';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <img src={logo} alt="Sunshine Infrastructure Global" />

          <p>
            Premium construction, architecture, interiors and infrastructure
            solutions with quality, planning and trust.
          </p>
        </div>

        <div className={styles.links}>
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/">About</a>
          <a href="/">Services</a>
          <a href="/">Projects</a>
          <a href="/">Blog</a>
          <a href="/">Contact</a>
        </div>

        <div className={styles.links}>
          <h3>Services</h3>
          <a href="/">Civil Construction</a>
          <a href="/">Architecture Planning</a>
          <a href="/">Interior Design</a>
          <a href="/">Infrastructure Development</a>
        </div>

        <div className={styles.contact}>
          <h3>Contact</h3>
          <p>Hyderabad, Telangana</p>
          <p>+91 98765 43210</p>
          <p>info@sunshineinfra.com</p>

          <button>Get Quote</button>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2026 Sunshine Infrastructure Global. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
