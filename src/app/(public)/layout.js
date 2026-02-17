// src/app/(public)/layout.js
import Link from 'next/link';
import Image from 'next/image';
import styles from './public-layout.module.css';

export default function PublicLayout({ children }) {
  return (
    <div className={styles.publicLayout}>
      <header className={styles.header}>
        <nav className={styles.navbar}>
          <div className={styles.navContainer}>
            <Link href="/" className={styles.logo}>
              <Image src="/images/logo.svg" alt="MediCare Plus" width={40} height={40} />
              <span>MediCare Plus</span>
            </Link>
            
            <div className={styles.navLinks}>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/doctors">Doctors</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact</Link>
            </div>

            <div className={styles.navActions}>
              <Link href="/search" className={styles.searchBtn}>🔍</Link>
              <Link href="/login" className={styles.loginBtn}>Login</Link>
              <Link href="/register" className={styles.registerBtn}>Register</Link>
            </div>
          </div>
        </nav>
      </header>

      <main className={styles.mainContent}>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerGrid}>
            <div className={styles.footerSection}>
              <h3>MediCare Plus</h3>
              <p>Providing compassionate healthcare with advanced technology since 2010.</p>
              <div className={styles.socialLinks}>
                <a href="#" aria-label="Facebook">📘</a>
                <a href="#" aria-label="Twitter">🐦</a>
                <a href="#" aria-label="LinkedIn">💼</a>
                <a href="#" aria-label="Instagram">📷</a>
              </div>
            </div>

            <div className={styles.footerSection}>
              <h4>Quick Links</h4>
              <ul>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/services">Our Services</Link></li>
                <li><Link href="/doctors">Find a Doctor</Link></li>
                <li><Link href="/pricing">Pricing</Link></li>
                <li><Link href="/blog">Blog</Link></li>
              </ul>
            </div>

            <div className={styles.footerSection}>
              <h4>Support</h4>
              <ul>
                <li><Link href="/faq">FAQ</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
                <li><Link href="/cookies">Cookie Policy</Link></li>
              </ul>
            </div>

            <div className={styles.footerSection}>
              <h4>Contact Info</h4>
              <ul>
                <li>📍 123 Healthcare Ave, Medical City</li>
                <li>📞 +1 (555) 123-4567</li>
                <li>✉️ info@medicareplus.com</li>
                <li>🕒 24/7 Emergency Services</li>
              </ul>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} MediCare Plus. All rights reserved.</p>
            <div className={styles.footerLinks}>
              <Link href="/sitemap">Sitemap</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/cookies">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}