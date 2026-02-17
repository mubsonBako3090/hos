// src/app/contact/page.jsx
'use client';

import { useState } from 'react';
import styles from './contact.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    message: '',
    consent: false
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const departments = [
    'General Inquiry',
    'Appointments',
    'Billing',
    'Medical Records',
    'Emergency',
    'Human Resources',
    'Feedback'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubmitStatus('success');
      setIsSubmitting(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        department: '',
        message: '',
        consent: false
      });
    }, 1500);
  };

  return (
    <div className={styles.contactPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>Contact Us</h1>
          <p>We're here to help you 24/7</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className={styles.infoCards}>
        <div className={styles.container}>
          <div className={styles.cardsGrid}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>📍</div>
              <h3>Visit Us</h3>
              <p>123 Healthcare Avenue<br />Medical City, MC 12345</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>📞</div>
              <h3>Call Us</h3>
              <p>Emergency: +1 (555) 123-9999<br />General: +1 (555) 123-4567</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>✉️</div>
              <h3>Email Us</h3>
              <p>info@medicareplus.com<br />support@medicareplus.com</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🕒</div>
              <h3>Working Hours</h3>
              <p>24/7 Emergency<br />Mon-Fri: 8am - 8pm</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <div className={styles.formContainer}>
              <h2>Send Us a Message</h2>
              
              {submitStatus === 'success' && (
                <div className={styles.successMessage}>
                  <div className={styles.successIcon}>✓</div>
                  <h3>Message Sent!</h3>
                  <p>We'll get back to you within 24 hours.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="department">Department</label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    >
                      <option value="">Select a department</option>
                      {departments.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                  ></textarea>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                    />
                    <span>I consent to having this website store my submitted information</span>
                  </label>
                </div>

                <button 
                  type="submit" 
                  className={styles.submitBtn}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            <div className={styles.mapContainer}>
              <h2>Find Us Here</h2>
              <div className={styles.map}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-73.9851076845843!3d40.75889697932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Hospital Location"
                ></iframe>
              </div>
              
              <div className={styles.directions}>
                <h3>How to Get Here</h3>
                <ul>
                  <li>🚗 Free parking available for patients and visitors</li>
                  <li>🚇 Subway: 5 min walk from Medical Center Station</li>
                  <li>🚌 Bus: Routes 10, 20, 30 stop right outside</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className={styles.faqPreview}>
        <div className={styles.container}>
          <h2>Frequently Asked Questions</h2>
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}>
              <h3>How do I schedule an appointment?</h3>
              <p>You can book appointments online through our patient portal, call our appointment line, or visit us in person.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>What insurance do you accept?</h3>
              <p>We accept most major insurance plans. Contact our billing department for specific inquiries.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Is there 24/7 emergency service?</h3>
              <p>Yes, our emergency department is open 24/7, 365 days a year.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>How can I access my medical records?</h3>
              <p>Medical records can be accessed through our patient portal or by submitting a request form.</p>
            </div>
          </div>
          <div className={styles.viewAllFaq}>
            <a href="/faq" className={styles.viewAllBtn}>View All FAQs →</a>
          </div>
        </div>
      </section>
    </div>
  );
}