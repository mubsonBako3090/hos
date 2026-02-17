// src/app/(auth)/verify-email/page.jsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from './verify-email.module.css';

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const email = searchParams.get('email');

  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [message, setMessage] = useState('');
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (token) {
      verifyEmail();
    } else if (email) {
      setStatus('pending');
    } else {
      router.push('/register');
    }
  }, [token, email, router]);

  useEffect(() => {
    if (status === 'success' && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (status === 'success' && countdown === 0) {
      router.push('/login');
    }
  }, [status, countdown, router]);

  const verifyEmail = async () => {
    try {
      const response = await fetch(`/api/auth/verify-email?token=${token}`);
      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage('Email verified successfully!');
      } else {
        setStatus('error');
        setMessage(data.message || 'Verification failed');
      }
    } catch (err) {
      setStatus('error');
      setMessage('An error occurred during verification');
    }
  };

  const resendVerification = async () => {
    try {
      setStatus('verifying');
      const response = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('resend');
        setMessage('Verification email sent! Please check your inbox.');
      } else {
        setStatus('error');
        setMessage(data.message || 'Failed to resend verification');
      }
    } catch (err) {
      setStatus('error');
      setMessage('An error occurred');
    }
  };

  const renderContent = () => {
    switch (status) {
      case 'verifying':
        return (
          <div className={styles.verifyingState}>
            <div className={styles.spinner}></div>
            <h3>Verifying your email...</h3>
            <p>Please wait while we verify your email address.</p>
          </div>
        );

      case 'success':
        return (
          <div className={styles.successState}>
            <div className={styles.successIcon}>✓</div>
            <h3>Email Verified!</h3>
            <p>{message}</p>
            <p className={styles.redirect}>
              Redirecting to login in {countdown} seconds...
            </p>
            <Link href="/login" className={styles.loginLink}>
              Go to Login Now
            </Link>
          </div>
        );

      case 'pending':
        return (
          <div className={styles.pendingState}>
            <div className={styles.pendingIcon}>✉️</div>
            <h3>Verify Your Email</h3>
            <p>
              We've sent a verification email to <strong>{email}</strong>.
              Please check your inbox and click the verification link.
            </p>
            <div className={styles.actions}>
              <button onClick={resendVerification} className={styles.resendButton}>
                Resend Verification Email
              </button>
              <Link href="/login" className={styles.loginLink}>
                Go to Login
              </Link>
            </div>
          </div>
        );

      case 'resend':
        return (
          <div className={styles.resendState}>
            <div className={styles.successIcon}>✓</div>
            <h3>Email Sent!</h3>
            <p>{message}</p>
            <Link href="/login" className={styles.loginLink}>
              Go to Login
            </Link>
          </div>
        );

      case 'error':
        return (
          <div className={styles.errorState}>
            <div className={styles.errorIcon}>!</div>
            <h3>Verification Failed</h3>
            <p>{message}</p>
            <div className={styles.actions}>
              <button onClick={resendVerification} className={styles.resendButton}>
                Resend Verification Email
              </button>
              <Link href="/register" className={styles.registerLink}>
                Create New Account
              </Link>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.verifyEmailContainer}>
      <div className={styles.header}>
        <h2>Email Verification</h2>
      </div>
      <div className={styles.content}>
        {renderContent()}
      </div>
    </div>
  );
}