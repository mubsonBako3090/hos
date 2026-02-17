// src/app/(auth)/unauthorized/page.jsx
'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './unauthorized.module.css';

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <div className={styles.unauthorizedContainer}>
      <div className={styles.content}>
        <div className={styles.icon}>🚫</div>
        <h1 className={styles.title}>Access Denied</h1>
        <p className={styles.message}>
          You don't have permission to access this page. 
          Please contact your administrator if you believe this is a mistake.
        </p>

        <div className={styles.errorCode}>
          <span>4</span>
          <span>0</span>
          <span>3</span>
        </div>

        <div className={styles.actions}>
          <button 
            onClick={() => router.back()} 
            className={styles.goBackButton}
          >
            ← Go Back
          </button>
          <Link href="/" className={styles.homeButton}>
            Go to Homepage
          </Link>
        </div>

        <div className={styles.helpSection}>
          <h3>Need Help?</h3>
          <p>Here are some things you can try:</p>
          <ul className={styles.helpList}>
            <li>Check if you're logged in with the correct account</li>
            <li>Verify your account has the necessary permissions</li>
            <li>Contact the system administrator for access</li>
            <li>Try logging out and logging back in</li>
          </ul>
        </div>

        <div className={styles.contactSupport}>
          <p>
            Still having issues?{' '}
            <Link href="/contact-support" className={styles.supportLink}>
              Contact Support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
