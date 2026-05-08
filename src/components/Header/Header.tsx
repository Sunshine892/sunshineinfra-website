import { Link, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import styles from './Header.module.css';
import logo from '../../assets/logo.png';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logoWrapper} onClick={closeMenu}>
          <img src={logo} alt="Sunshine Infrastructure Global" />
        </Link>

        <nav className={styles.nav}>
          <NavLink to="/">Home</NavLink>

          <div className={styles.dropdown}>
            <span className={styles.dummyMenu}>About</span>

            <div className={styles.dropdownMenu}>
              <NavLink to="/about">About Us</NavLink>
              <NavLink to="/about/founder">CEO / Founder</NavLink>
              <NavLink to="/about/vision-mission">Vision & Mission</NavLink>
            </div>
          </div>

          <NavLink to="/services">Services</NavLink>

          <div className={styles.dropdown}>
            <NavLink to="/projects">Projects</NavLink>

            <div className={styles.dropdownMenu}>
              <NavLink to="/projects/completed">Completed Projects</NavLink>
              <NavLink to="/projects/ongoing">Ongoing Projects</NavLink>
            </div>
          </div>

          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <Link to="/contact" className={styles.ctaButton}>
          Get Quote
        </Link>

        <button
          className={`${styles.menuButton} ${isMenuOpen ? styles.menuOpen : ''}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div
        className={`${styles.mobileMenu} ${isMenuOpen ? styles.showMenu : ''}`}
      >
        <Link to="/" onClick={closeMenu}>
          Home
        </Link>

        <span className={styles.mobileMenuTitle}>About</span>
        <Link to="/about" onClick={closeMenu}>
          About Us
        </Link>
        <Link to="/about/founder" onClick={closeMenu}>
          CEO / Founder
        </Link>
        <Link to="/about/vision-mission" onClick={closeMenu}>
          Vision & Mission
        </Link>

        <Link to="/services" onClick={closeMenu}>
          Services
        </Link>

        <Link to="/projects" onClick={closeMenu}>
          Projects
        </Link>
        <Link to="/projects/completed" onClick={closeMenu}>
          Completed Projects
        </Link>
        <Link to="/projects/ongoing" onClick={closeMenu}>
          Ongoing Projects
        </Link>

        <Link to="/blog" onClick={closeMenu}>
          Blog
        </Link>
        <Link to="/contact" onClick={closeMenu}>
          Contact
        </Link>

        <Link to="/contact" className={styles.mobileCta} onClick={closeMenu}>
          Get Quote
        </Link>
      </div>
    </header>
  );
}

export default Header;
