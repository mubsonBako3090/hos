// src/app/about/page.jsx
import Image from 'next/image';
import Link from 'next/link';
import styles from './about.module.css';

export const metadata = {
  title: 'About Us - MediCare Plus Hospital',
  description: 'Learn about our history, mission, values, and the team that makes MediCare Plus a leader in healthcare.',
};

export default function AboutPage() {
  const stats = [
    { number: '25+', label: 'Years of Excellence' },
    { number: '500+', label: 'Expert Doctors' },
    { number: '1000+', label: 'Medical Staff' },
    { number: '100k+', label: 'Patients Served' },
  ];

  const values = [
    {
      icon: '❤️',
      title: 'Compassion',
      description: 'We treat every patient with kindness, empathy, and respect, putting their needs first.'
    },
    {
      icon: '🔬',
      title: 'Excellence',
      description: 'We strive for the highest standards in medical care, continuously improving our services.'
    },
    {
      icon: '🤝',
      title: 'Integrity',
      description: 'We operate with honesty, transparency, and ethical practices in all we do.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'We embrace cutting-edge technology and treatments to provide the best care possible.'
    }
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      image: '/images/team/doctor1.jpg',
      bio: '30+ years experience in internal medicine'
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Head of Surgery',
      image: '/images/team/doctor2.jpg',
      bio: 'Specialist in minimally invasive procedures'
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Pediatrics Director',
      image: '/images/team/doctor3.jpg',
      bio: 'Dedicated to children\'s healthcare for 20 years'
    },
    {
      name: 'Dr. James Wilson',
      role: 'Emergency Medicine Chief',
      image: '/images/team/doctor4.jpg',
      bio: 'Leading emergency response and trauma care'
    }
  ];

  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>About MediCare Plus</h1>
          <p>Providing compassionate, innovative healthcare for over 25 years</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statCard}>
                <div className={styles.statNumber}>{stat.number}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyContent}>
              <h2>Our Story</h2>
              <p className={styles.storyLead}>
                Founded in 1998, MediCare Plus began as a small community clinic with a big dream: to provide exceptional healthcare to everyone.
              </p>
              <p>
                Today, we've grown into a premier medical facility with state-of-the-art technology and a team of over 500 specialist doctors. Despite our growth, we've never lost sight of our original mission: treating every patient like family.
              </p>
              <p>
                Our journey has been marked by continuous innovation in medical treatments, expansion of services, and most importantly, the trust of thousands of patients who've chosen us for their healthcare needs.
              </p>
              <Link href="/services" className={styles.learnMoreBtn}>
                Explore Our Services
              </Link>
            </div>
            <div className={styles.storyImage}>
              <Image 
                src="/images/hospital-history.jpg" 
                alt="MediCare Plus Hospital History"
                width={600}
                height={400}
                className={styles.image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={styles.missionVision}>
        <div className={styles.container}>
          <div className={styles.mvGrid}>
            <div className={styles.missionCard}>
              <div className={styles.mvIcon}>🎯</div>
              <h3>Our Mission</h3>
              <p>
                To enhance the health and well-being of our community by providing accessible, high-quality, and compassionate healthcare services.
              </p>
            </div>
            <div className={styles.visionCard}>
              <div className={styles.mvIcon}>👁️</div>
              <h3>Our Vision</h3>
              <p>
                To be the leading healthcare provider recognized for clinical excellence, patient-centered care, and innovative medical solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.values}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Core Values</h2>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div key={index} className={styles.valueCard}>
                <div className={styles.valueIcon}>{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className={styles.leadership}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Leadership Team</h2>
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div className={styles.teamImage}>
                  <Image 
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={300}
                    className={styles.memberImage}
                  />
                </div>
                <h3>{member.name}</h3>
                <p className={styles.memberRole}>{member.role}</p>
                <p className={styles.memberBio}>{member.bio}</p>
              </div>
            ))}
          </div>
          <div className={styles.viewAll}>
            <Link href="/doctors" className={styles.viewAllBtn}>
              Meet All Our Doctors →
            </Link>
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className={styles.accreditation}>
        <div className={styles.container}>
          <h2>Accreditations & Awards</h2>
          <div className={styles.accredGrid}>
            <div className={styles.accredItem}>🏥 JCI Accredited</div>
            <div className={styles.accredItem}>⭐ ISO 9001:2015</div>
            <div className={styles.accredItem}>🏆 Best Hospital 2023</div>
            <div className={styles.accredItem}>📋 NABH Certified</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2>Experience the MediCare Plus Difference</h2>
          <p>Schedule an appointment or visit us today</p>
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