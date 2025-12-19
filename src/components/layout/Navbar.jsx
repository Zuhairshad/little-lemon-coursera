import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <nav className={styles.navbar} role="navigation" aria-label="Main navigation">
            <div className={`container ${styles.navContainer}`}>
                <Link to="/" className={styles.logo} aria-label="Little Lemon Home">
                    <img src="/logo.svg" alt="Little Lemon" className={styles.logoImg} />
                </Link>

                <button
                    className={styles.menuToggle}
                    onClick={toggleMenu}
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="nav-menu"
                >
                    <span className={styles.hamburger}></span>
                    <span className={styles.hamburger}></span>
                    <span className={styles.hamburger}></span>
                </button>

                <ul
                    id="nav-menu"
                    className={`${styles.navMenu} ${isMenuOpen ? styles.active : ''}`}
                >
                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                            onClick={closeMenu}
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <a href="/#about" className={styles.navLink} onClick={closeMenu}>
                            About
                        </a>
                    </li>
                    <li>
                        <a href="/#menu" className={styles.navLink} onClick={closeMenu}>
                            Menu
                        </a>
                    </li>
                    <li>
                        <NavLink
                            to="/booking"
                            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                            onClick={closeMenu}
                        >
                            Reservations
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/booking"
                            className={styles.reserveBtn}
                            onClick={closeMenu}
                        >
                            Reserve a Table
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
