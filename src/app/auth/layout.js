// src/app/(auth)/layout.js
import Link from 'next/link';
import Image from 'next/image';
import styles from './auth.module.css';

export default function AuthLayout({ children }) {
  return (
    <div className={styles.authContainer}>
      <div className={styles.authWrapper}>
        <div className={styles.authLeft}>
          <div className={styles.overlay}></div>
          <div className={styles.authContent}>
            <Link href="/" className={styles.logoLink}>
              <Image 
                src="/images/logo.svg" 
                alt="Hospital Management System" 
                width={60} 
                height={60}
                className={styles.logo}
              />
              <h1 className={styles.logoText}>MediCare Plus</h1>
            </Link>
            <div className={styles.authQuote}>
              <h2>Welcome to MediCare Plus</h2>
              <p>Providing compassionate healthcare with advanced technology</p>
            </div>
            <div className={styles.authFeatures}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>24/7 Patient Care</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Expert Medical Team</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Secure Health Records</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.authRight}>
          {children}
        </div>
      </div>
    </div>
  );
}