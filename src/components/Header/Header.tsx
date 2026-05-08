import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import styles from './Header.module.css';
import logo from '../../assets/logo.png';

function Header() {
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isAboutActive = location.pathname.startsWith('/about');
  const isProjectsActive = location.pathname.startsWith('/projects');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsAboutOpen(false);
    setIsProjectsOpen(false);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logoWrapper} onClick={closeMenu}>
          <img src={logo} alt="Sunshine Infrastructure Global" />
        </Link>

        <nav className={styles.nav}>
          <NavLink to="/">Home</NavLink>

          <div className={styles.dropdown}>
            <span
              className={`${styles.dummyMenu} ${
                isAboutActive ? styles.activeMenu : ''
              }`}
            >
              About
            </span>

            <div className={styles.dropdownMenu}>
              <NavLink to="/about">About Us</NavLink>
              <NavLink to="/about/founder">CEO / Founder</NavLink>
              <NavLink to="/about/vision-mission">Vision & Mission</NavLink>
            </div>
          </div>

          <NavLink to="/services">Services</NavLink>

          <div className={styles.dropdown}>
            <span
              className={`${styles.dummyMenu} ${
                isProjectsActive ? styles.activeMenu : ''
              }`}
            >
              Projects
            </span>

            <div className={styles.dropdownMenu}>
              <NavLink to="/projects">All Projects</NavLink>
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
        <NavLink to="/" onClick={closeMenu}>
          Home
        </NavLink>

        <button
          type="button"
          className={`${styles.mobileDropdownButton} ${
            isAboutActive ? styles.mobileActive : ''
          }`}
          onClick={() => setIsAboutOpen((prev) => !prev)}
        >
          <span>About</span>
          <strong>{isAboutOpen ? '−' : '+'}</strong>
        </button>

        <div
          className={`${styles.mobileSubmenu} ${
            isAboutOpen ? styles.showSubmenu : ''
          }`}
        >
          <NavLink to="/about" onClick={closeMenu}>
            About Us
          </NavLink>
          <NavLink to="/about/founder" onClick={closeMenu}>
            CEO / Founder
          </NavLink>
          <NavLink to="/about/vision-mission" onClick={closeMenu}>
            Vision & Mission
          </NavLink>
        </div>

        <NavLink to="/services" onClick={closeMenu}>
          Services
        </NavLink>

        <button
          type="button"
          className={`${styles.mobileDropdownButton} ${
            isProjectsActive ? styles.mobileActive : ''
          }`}
          onClick={() => setIsProjectsOpen((prev) => !prev)}
        >
          <span>Projects</span>
          <strong>{isProjectsOpen ? '−' : '+'}</strong>
        </button>

        <div
          className={`${styles.mobileSubmenu} ${
            isProjectsOpen ? styles.showSubmenu : ''
          }`}
        >
          <NavLink to="/projects" onClick={closeMenu}>
            All Projects
          </NavLink>
          <NavLink to="/projects/completed" onClick={closeMenu}>
            Completed Projects
          </NavLink>
          <NavLink to="/projects/ongoing" onClick={closeMenu}>
            Ongoing Projects
          </NavLink>
        </div>

        <NavLink to="/blog" onClick={closeMenu}>
          Blog
        </NavLink>
        <NavLink to="/contact" onClick={closeMenu}>
          Contact
        </NavLink>

        <Link to="/contact" className={styles.mobileCta} onClick={closeMenu}>
          Get Quote
        </Link>
      </div>
    </header>
  );
}

export default Header;
