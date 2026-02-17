// src/app/(auth)/two-factor/page.jsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './two-factor.module.css';

export default function TwoFactorPage() {
  const router = useRouter();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleChange = (index, value) => {
    if (value.length > 1) {
      // Handle paste
      const pastedCode = value.slice(0, 6).split('');
      const newCode = [...code];
      pastedCode.forEach((char, i) => {
        if (i < 6) newCode[i] = char;
      });
      setCode(newCode);
      
      // Focus last filled input
      const lastFilledIndex = Math.min(pastedCode.length - 1, 5);
      if (inputRefs.current[lastFilledIndex]) {
        inputRefs.current[lastFilledIndex].focus();
      }
    } else {
      // Handle single digit
      if (/^\d*$/.test(value)) {
        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);

        // Auto-focus next input
        if (value && index < 5 && inputRefs.current[index + 1]) {
          inputRefs.current[index + 1].focus();
        }
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      // Focus previous input on backspace
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const verificationCode = code.join('');
    
    if (verificationCode.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: verificationCode }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid verification code');
      }

      // Redirect to dashboard based on user role
      const userRole = data.user?.role || 'patient';
      router.push(`/${userRole}/dashboard`);
    } catch (err) {
      setError(err.message);
      // Clear inputs on error
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/auth/resend-2fa', {
        method: 'POST',
      });

      if (response.ok) {
        setTimeLeft(300);
        setCanResend(false);
        setCode(['', '', '', '', '', '']);
        setError('');
      }
    } catch (err) {
      setError('Failed to resend code');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.twoFactorContainer}>
      <div className={styles.header}>
        <h2>Two-Factor Authentication</h2>
        <p>Enter the verification code from your authenticator app</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        {error && <div className={styles.errorAlert}>{error}</div>}

        <div className={styles.codeInputs}>
          {code.map((digit, index) => (
            <input
              key={index}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              ref={(el) => (inputRefs.current[index] = el)}
              className={styles.codeInput}
              disabled={isLoading}
              autoFocus={index === 0}
            />
          ))}
        </div>

        <div className={styles.timer}>
          {!canResend ? (
            <p>Code expires in: <span className={styles.time}>{formatTime()}</span></p>
          ) : (
            <p className={styles.expired}>Code expired</p>
          )}
        </div>

        <button 
          type="submit" 
          className={styles.verifyButton}
          disabled={isLoading}
        >
          {isLoading ? 'Verifying...' : 'Verify'}
        </button>

        <div className={styles.actions}>
          {canResend && (
            <button 
              type="button" 
              onClick={handleResendCode}
              className={styles.resendButton}
              disabled={isLoading}
            >
              Resend Code
            </button>
          )}
          <Link href="/login" className={styles.backLink}>
            Back to Login
          </Link>
        </div>

        <div className={styles.helpText}>
          <p>Having trouble? <Link href="/help/2fa">Get help</Link></p>
        </div>
      </form>

      <div className={styles.alternativeMethods}>
        <p className={styles.orText}>Or use alternative methods</p>
        <div className={styles.methods}>
          <button className={styles.methodButton}>
            <span className={styles.methodIcon}>📱</span>
            SMS Verification
          </button>
          <button className={styles.methodButton}>
            <span className={styles.methodIcon}>🔑</span>
            Recovery Codes
          </button>
        </div>
      </div>
    </div>
  );
}