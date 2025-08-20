import { useState } from 'react';
import styles from './Navbar.module.css';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleMenu();
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={styles.navbar} role="navigation" aria-label="主导航">
      <div className={styles.container}>
        <div className={styles.brand}>
          <h1>LandingPage</h1>
        </div>
        
        <div className={styles.navActions}>
          <ul className={`${styles.navLinks} ${isMenuOpen ? styles.navLinksOpen : ''}`}>
            <li>
              <button 
                onClick={() => scrollToSection('hero')}
                className={styles.navLink}
              >
                首页
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('features')}
                className={styles.navLink}
              >
                特性
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('faq')}
                className={styles.navLink}
              >
                FAQ
              </button>
            </li>
          </ul>
          
          <ThemeToggle />
          
          <button
            className={styles.hamburger}
            onClick={toggleMenu}
            onKeyDown={handleKeyDown}
            aria-expanded={isMenuOpen}
            aria-controls="nav-menu"
            aria-label={isMenuOpen ? '关闭菜单' : '打开菜单'}
          >
            <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineOpen : ''}`}></span>
            <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineOpen : ''}`}></span>
            <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineOpen : ''}`}></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;