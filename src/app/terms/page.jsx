// src/app/terms/page.jsx
import Link from 'next/link';
import styles from './terms.module.css';

export const metadata = {
  title: 'Terms of Service - MediCare Plus Hospital',
  description: 'Read the terms and conditions governing the use of MediCare Plus services and website.',
};

export default function TermsPage() {
  const lastUpdated = 'January 15, 2024';

  return (
    <div className={styles.termsPage}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1>Terms of Service</h1>
          <p className={styles.lastUpdated}>Last Updated: {lastUpdated}</p>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <section className={styles.section}>
            <h2>Agreement to Terms</h2>
            <p>
              By accessing or using the MediCare Plus website, mobile application, or services (collectively, the "Services"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our Services.
            </p>
            <p>
              These terms constitute a legally binding agreement between you and MediCare Plus Hospital ("we," "us," or "our"). Your use of our Services indicates your acceptance of these terms.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Eligibility</h2>
            <p>By using our Services, you represent and warrant that:</p>
            <ul>
              <li>You are at least 18 years of age or have parental consent</li>
              <li>You have the legal capacity to enter into this agreement</li>
              <li>You will use our Services in compliance with all applicable laws</li>
              <li>The information you provide is accurate and complete</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Medical Disclaimer</h2>
            <p>
              The information provided through our Services is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
            </p>
            <p>
              In case of a medical emergency, call 911 or go to the nearest emergency room immediately. Do not rely on electronic communications for urgent medical needs.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Account Registration</h2>
            <p>
              To access certain features of our Services, you may need to create an account. You are responsible for:
            </p>
            <ul>
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use</li>
              <li>Providing accurate and complete information</li>
            </ul>
            <p>
              We reserve the right to suspend or terminate accounts that violate these terms or for any other reason at our discretion.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Appointments and Cancellations</h2>
            <h3>Scheduling</h3>
            <p>
              Appointments can be scheduled through our online portal, by phone, or in person. We strive to accommodate your preferred times but cannot guarantee specific appointments.
            </p>
            
            <h3>Cancellation Policy</h3>
            <p>
              We require at least 24 hours notice for appointment cancellations or rescheduling. Late cancellations or no-shows may incur a fee of $50. Exceptions may be made for emergencies.
            </p>
            
            <h3>Wait Times</h3>
            <p>
              While we make every effort to see patients promptly, wait times can vary due to emergencies and unexpected situations. We appreciate your patience.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Payment and Billing</h2>
            <h3>Fees</h3>
            <p>
              You agree to pay all fees for services provided, including co-pays, deductibles, and any amounts not covered by insurance. Payment is due at the time of service unless other arrangements have been made.
            </p>
            
            <h3>Insurance</h3>
            <p>
              We will submit claims to your insurance company as a courtesy. However, you are ultimately responsible for all charges regardless of insurance coverage.
            </p>
            
            <h3>Refunds</h3>
            <p>
              Refunds are handled on a case-by-case basis. Overpayments will be refunded within 30 days of identification. Services already rendered are generally non-refundable.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Telehealth Services</h2>
            <p>
              Our telehealth services are subject to specific terms and conditions:
            </p>
            <ul>
              <li>You must be physically located in a state where your provider is licensed</li>
              <li>You need a reliable internet connection and compatible device</li>
              <li>Not all conditions are appropriate for telehealth visits</li>
              <li>In-person follow-up may be required</li>
              <li>We cannot guarantee the security of your connection</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Intellectual Property</h2>
            <p>
              All content on our website and applications, including text, graphics, logos, images, and software, is the property of MediCare Plus or its licensors and is protected by copyright, trademark, and other intellectual property laws.
            </p>
            <p>
              You may not reproduce, distribute, modify, create derivative works of, publicly display, or commercially exploit any content without our written permission.
            </p>
          </section>

          <section className={styles.section}>
            <h2>User Conduct</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use our Services for any illegal purpose</li>
              <li>Harass, abuse, or harm others</li>
              <li>Impersonate any person or entity</li>
              <li>Interfere with the operation of our Services</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Upload viruses or malicious code</li>
              <li>Collect user information without consent</li>
              <li>Use automated means to access our Services</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Third-Party Links</h2>
            <p>
              Our Services may contain links to third-party websites or services that are not owned or controlled by us. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, MediCare Plus shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
            </p>
            <ul>
              <li>Your use or inability to use our Services</li>
              <li>Any conduct or content of any third party</li>
              <li>Unauthorized access to your information</li>
              <li>Medical outcomes or treatment results</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless MediCare Plus, its employees, contractors, and affiliates from any claims, damages, losses, liabilities, and expenses arising out of your use of our Services or violation of these terms.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Modifications to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of our Services after changes constitutes acceptance of the modified terms.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Governing Law</h2>
            <p>
              These terms shall be governed by the laws of the State without regard to its conflict of law provisions. Any disputes shall be resolved in the courts of Medical City.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Contact Information</h2>
            <p>
              For questions about these Terms of Service, please contact us:
            </p>
            <div className={styles.contactInfo}>
              <p><strong>Legal Department</strong></p>
              <p>MediCare Plus Hospital</p>
              <p>123 Healthcare Avenue</p>
              <p>Medical City, MC 12345</p>
              <p>Email: legal@medicareplus.com</p>
              <p>Phone: (555) 123-4567</p>
            </div>
          </section>
        </div>

        {/* Acceptance */}
        <div className={styles.acceptance}>
          <p>
            By using our Services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
          </p>
        </div>
      </div>
    </div>
  );
}
             