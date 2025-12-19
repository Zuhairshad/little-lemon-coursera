import styles from './Footer.module.css'

function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className={styles.footer} role="contentinfo">
            <div className={`container ${styles.footerContainer}`}>
                <div className={styles.footerSection}>
                    <img src="/logo.svg" alt="Little Lemon" className={styles.footerLogo} />
                    <p className={styles.footerTagline}>
                        A family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
                    </p>
                </div>

                <div className={styles.footerSection}>
                    <h3 className={styles.footerHeading}>Navigation</h3>
                    <ul className={styles.footerLinks}>
                        <li><a href="/">Home</a></li>
                        <li><a href="/#about">About</a></li>
                        <li><a href="/#menu">Menu</a></li>
                        <li><a href="/booking">Reservations</a></li>
                    </ul>
                </div>

                <div className={styles.footerSection}>
                    <h3 className={styles.footerHeading}>Contact</h3>
                    <ul className={styles.footerLinks}>
                        <li>
                            <a href="tel:+1234567890" aria-label="Phone number">
                                📞 (123) 456-7890
                            </a>
                        </li>
                        <li>
                            <a href="mailto:info@littlelemon.com" aria-label="Email address">
                                ✉️ info@littlelemon.com
                            </a>
                        </li>
                        <li>
                            <address style={{ fontStyle: 'normal' }}>
                                📍 123 Mediterranean St, Chicago, IL
                            </address>
                        </li>
                    </ul>
                </div>

                <div className={styles.footerSection}>
                    <h3 className={styles.footerHeading}>Follow Us</h3>
                    <div className={styles.socialLinks}>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <span className={styles.socialIcon}>f</span>
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <span className={styles.socialIcon}>📷</span>
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                            <span className={styles.socialIcon}>🐦</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <div className="container">
                    <p className={styles.copyright}>
                        &copy; {currentYear} Little Lemon. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
