// src/app/privacy/page.jsx
import Link from 'next/link';
import styles from './privacy.module.css';

export const metadata = {
  title: 'Privacy Policy - MediCare Plus Hospital',
  description: 'Learn about how MediCare Plus collects, uses, and protects your personal and medical information.',
};

export default function PrivacyPage() {
  const lastUpdated = 'January 15, 2024';

  return (
    <div className={styles.privacyPage}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1>Privacy Policy</h1>
          <p className={styles.lastUpdated}>Last Updated: {lastUpdated}</p>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <section className={styles.section}>
            <h2>Introduction</h2>
            <p>
              At MediCare Plus, we are committed to protecting your privacy and ensuring the security of your personal and medical information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
            <p>
              Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site or use our services.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Information We Collect</h2>
            <h3>Personal Information</h3>
            <p>We may collect personal information that you voluntarily provide to us when you:</p>
            <ul>
              <li>Register for an account</li>
              <li>Schedule an appointment</li>
              <li>Request medical records</li>
              <li>Contact us for support</li>
              <li>Subscribe to our newsletter</li>
              <li>Complete a survey or feedback form</li>
            </ul>
            <p>This information may include:</p>
            <ul>
              <li>Name, date of birth, and gender</li>
              <li>Contact information (email, phone number, address)</li>
              <li>Insurance information</li>
              <li>Medical history and health information</li>
              <li>Payment information</li>
              <li>Government-issued ID numbers</li>
            </ul>

            <h3>Automatically Collected Information</h3>
            <p>When you visit our website, we may automatically collect certain information about your device and usage, including:</p>
            <ul>
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Pages you visit</li>
              <li>Time and date of your visit</li>
              <li>Time spent on pages</li>
              <li>Clickstream data</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>How We Use Your Information</h2>
            <p>We use the information we collect for various purposes, including to:</p>
            <ul>
              <li>Provide and maintain our services</li>
              <li>Schedule and manage appointments</li>
              <li>Process payments and insurance claims</li>
              <li>Communicate with you about your care</li>
              <li>Send appointment reminders and notifications</li>
              <li>Respond to your inquiries and requests</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
              <li>Protect against fraud and unauthorized access</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>HIPAA Compliance</h2>
            <p>
              As a healthcare provider, we are committed to protecting your health information in accordance with the Health Insurance Portability and Accountability Act (HIPAA). We maintain physical, technical, and administrative safeguards to protect your protected health information (PHI).
            </p>
            <p>
              Your PHI may be used and disclosed for treatment, payment, and healthcare operations purposes as permitted by HIPAA. We will obtain your written authorization before using or disclosing your PHI for any other purpose.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Sharing Your Information</h2>
            <p>We may share your information in the following circumstances:</p>
            <ul>
              <li><strong>Healthcare Providers:</strong> With physicians, nurses, and other healthcare professionals involved in your care</li>
              <li><strong>Insurance Companies:</strong> For payment and coverage verification</li>
              <li><strong>Business Associates:</strong> With third-party vendors who help us provide services (subject to confidentiality agreements)</li>
              <li><strong>Legal Requirements:</strong> When required by law, court order, or government regulation</li>
              <li><strong>Emergency Situations:</strong> To prevent serious harm to you or others</li>
            </ul>
            <p>We do not sell your personal information to third parties.</p>
          </section>

          <section className={styles.section}>
            <h2>Your Rights</h2>
            <p>You have the following rights regarding your information:</p>
            <ul>
              <li><strong>Access:</strong> Request copies of your medical records</li>
              <li><strong>Amendment:</strong> Request corrections to your information</li>
              <li><strong>Restriction:</strong> Request restrictions on how we use your information</li>
              <li><strong>Confidential Communications:</strong> Request alternative means of communication</li>
              <li><strong>Accounting of Disclosures:</strong> Request a list of certain disclosures</li>
              <li><strong>Deletion:</strong> Request deletion of your information (subject to legal exceptions)</li>
            </ul>
            <p>To exercise these rights, please contact our Privacy Officer.</p>
          </section>

          <section className={styles.section}>
            <h2>Data Security</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your information against unauthorized access, alteration, disclosure, or destruction. These measures include:
            </p>
            <ul>
              <li>Encryption of data in transit and at rest</li>
              <li>Secure socket layer technology (SSL)</li>
              <li>Firewalls and intrusion detection systems</li>
              <li>Access controls and authentication procedures</li>
              <li>Regular security assessments and audits</li>
              <li>Employee training on data protection</li>
            </ul>
            <p>
              However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to enhance your experience on our website. Cookies are small files stored on your device that help us:
            </p>
            <ul>
              <li>Remember your preferences</li>
              <li>Understand how you use our site</li>
              <li>Improve site functionality</li>
              <li>Provide personalized content</li>
            </ul>
            <p>
              You can control cookies through your browser settings. However, disabling cookies may limit your ability to use certain features of our website.
            </p>
            <p>
              For more information, please see our <Link href="/cookies">Cookie Policy</Link>.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Children's Privacy</h2>
            <p>
              Our services are not directed to children under 13. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us immediately.
            </p>
            <p>
              For pediatric patients, we collect information from parents or legal guardians with appropriate consent.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date. In some cases, we may provide additional notice (such as email notification).
            </p>
            <p>
              We encourage you to review this Privacy Policy periodically for any changes.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy or our privacy practices, please contact us:
            </p>
            <div className={styles.contactInfo}>
              <p><strong>Privacy Officer</strong></p>
              <p>MediCare Plus Hospital</p>
              <p>123 Healthcare Avenue</p>
              <p>Medical City, MC 12345</p>
              <p>Email: privacy@medicareplus.com</p>
              <p>Phone: (555) 123-4567</p>
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <div className={styles.footer}>
          <p>
            By using our services, you acknowledge that you have read and understood this Privacy Policy.
          </p>
          <Link href="/contact" className={styles.contactBtn}>
            Contact Privacy Office
          </Link>
        </div>
      </div>
    </div>
  );
}
