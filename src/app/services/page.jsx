// src/app/services/page.jsx
import Link from 'next/link';
import Image from 'next/image';
import styles from './services.module.css';

export const metadata = {
  title: 'Our Services - MediCare Plus Hospital',
  description: 'Explore our comprehensive range of medical services including emergency care, surgery, cardiology, pediatrics, and more.',
};

export default function ServicesPage() {
  const services = [
    {
      icon: '🚑',
      title: 'Emergency Care',
      description: '24/7 emergency services with board-certified physicians and advanced life support equipment.',
      features: ['Trauma Center', 'Cardiac Emergency', 'Stroke Unit', 'Pediatric Emergency']
    },
    {
      icon: '🏥',
      title: 'Surgery',
      description: 'State-of-the-art operating rooms with minimally invasive and robotic surgery options.',
      features: ['General Surgery', 'Orthopedic Surgery', 'Cardiothoracic', 'Neurosurgery']
    },
    {
      icon: '❤️',
      title: 'Cardiology',
      description: 'Comprehensive heart care from diagnosis to treatment and rehabilitation.',
      features: ['Cardiac Imaging', 'Interventional Cardiology', 'Heart Failure Clinic', 'Cardiac Rehab']
    },
    {
      icon: '🧠',
      title: 'Neurology',
      description: 'Expert care for disorders of the brain, spine, and nervous system.',
      features: ['Stroke Care', 'Epilepsy Treatment', 'Movement Disorders', 'Memory Disorders']
    },
    {
      icon: '👶',
      title: 'Pediatrics',
      description: 'Child-friendly environment with specialists in pediatric medicine.',
      features: ['Well-Child Visits', 'Pediatric Emergency', 'Adolescent Medicine', 'Developmental Pediatrics']
    },
    {
      icon: '🤰',
      title: 'Maternity Care',
      description: 'Comprehensive care for mothers and babies before, during, and after birth.',
      features: ['Prenatal Care', 'High-Risk Pregnancy', 'Labor & Delivery', 'Postnatal Care']
    },
    {
      icon: '🦴',
      title: 'Orthopedics',
      description: 'Treatment for bone, joint, and muscle conditions with sports medicine expertise.',
      features: ['Joint Replacement', 'Sports Medicine', 'Spine Surgery', 'Physical Therapy']
    },
    {
      icon: '🔬',
      title: 'Diagnostic Imaging',
      description: 'Advanced imaging technology for accurate diagnosis.',
      features: ['MRI', 'CT Scan', 'Ultrasound', 'X-Ray', 'Mammography']
    },
    {
      icon: '🧪',
      title: 'Laboratory Services',
      description: 'Full-service clinical laboratory with rapid results.',
      features: ['Blood Work', 'Pathology', 'Genetic Testing', 'Urinalysis']
    },
    {
      icon: '💊',
      title: 'Pharmacy',
      description: 'In-house pharmacy for convenient medication access.',
      features: ['Prescription Filling', 'Medication Counseling', 'Compounding', 'Delivery Service']
    },
    {
      icon: '🏋️',
      title: 'Rehabilitation',
      description: 'Comprehensive therapy services for recovery and wellness.',
      features: ['Physical Therapy', 'Occupational Therapy', 'Speech Therapy', 'Sports Rehab']
    },
    {
      icon: '🧘',
      title: 'Wellness Programs',
      description: 'Preventive care and wellness services for healthy living.',
      features: ['Health Screenings', 'Nutrition Counseling', 'Stress Management', 'Smoking Cessation']
    }
  ];

  const departments = [
    { name: 'Internal Medicine', count: 45 },
    { name: 'Cardiology', count: 28 },
    { name: 'Pediatrics', count: 32 },
    { name: 'Orthopedics', count: 25 },
    { name: 'Neurology', count: 18 },
    { name: 'Oncology', count: 22 },
    { name: 'Gynecology', count: 20 },
    { name: 'Dermatology', count: 15 }
  ];

  return (
    <div className={styles.servicesPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>Our Medical Services</h1>
          <p>Comprehensive healthcare tailored to your needs</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className={styles.services}>
        <div className={styles.container}>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className={styles.serviceFeatures}>
                  {service.features.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))}
                </ul>
                <Link href={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`} 
                      className={styles.learnMore}>
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.whyChooseUs}>
        <div className={styles.container}>
          <h2>Why Choose Our Services?</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefit}>
              <div className={styles.benefitIcon}>👨‍⚕️</div>
              <h3>Expert Specialists</h3>
              <p>Board-certified physicians with years of experience</p>
            </div>
            <div className={styles.benefit}>
              <div className={styles.benefitIcon}>🏆</div>
              <h3>Advanced Technology</h3>
              <p>State-of-the-art equipment and treatment options</p>
            </div>
            <div className={styles.benefit}>
              <div className={styles.benefitIcon}>⏰</div>
              <h3>Minimal Wait Times</h3>
              <p>Efficient scheduling and prompt care</p>
            </div>
            <div className={styles.benefit}>
              <div className={styles.benefitIcon}>💙</div>
              <h3>Patient-Centered</h3>
              <p>Personalized care plans for your specific needs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Overview */}
      <section className={styles.departments}>
        <div className={styles.container}>
          <h2>Our Departments</h2>
          <div className={styles.departmentsGrid}>
            {departments.map((dept, index) => (
              <div key={index} className={styles.departmentCard}>
                <h3>{dept.name}</h3>
                <p>{dept.count}+ Specialists</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Info */}
      <section className={styles.insurance}>
        <div className={styles.container}>
          <div className={styles.insuranceContent}>
            <h2>Insurance & Payment Options</h2>
            <p>We accept most major insurance plans and offer flexible payment options</p>
            <div className={styles.insuranceLogos}>
              <span>🏥 Medicare</span>
              <span>💙 Blue Cross</span>
              <span>🟡 Aetna</span>
              <span>⚪ Cigna</span>
              <span>🟢 UnitedHealth</span>
            </div>
            <Link href="/pricing" className={styles.insuranceBtn}>
              View Pricing & Packages
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2>Ready to Schedule an Appointment?</h2>
          <p>Our team is here to provide the care you need</p>
          <div className={styles.ctaButtons}>
            <Link href="/appointments" className={styles.primaryBtn}>
              Book Appointment
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}