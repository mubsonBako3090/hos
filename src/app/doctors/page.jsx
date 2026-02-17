// src/app/doctors/page.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './doctors.module.css';

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');

  const specialties = [
    'All',
    'Cardiology',
    'Neurology',
    'Pediatrics',
    'Orthopedics',
    'Dermatology',
    'Gynecology',
    'Oncology',
    'Internal Medicine'
  ];

  const languages = [
    'All',
    'English',
    'Spanish',
    'French',
    'German',
    'Chinese',
    'Arabic',
    'Hindi'
  ];

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      image: '/images/doctors/doctor1.jpg',
      experience: '15 years',
      education: 'Harvard Medical School',
      languages: ['English', 'Spanish'],
      rating: 4.9,
      patients: 1500,
      availability: 'Available Today',
      nextAvailable: 'Today'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Neurology',
      image: '/images/doctors/doctor2.jpg',
      experience: '12 years',
      education: 'Johns Hopkins University',
      languages: ['English', 'Chinese'],
      rating: 4.8,
      patients: 1200,
      availability: 'Available Tomorrow',
      nextAvailable: 'Tomorrow'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialty: 'Pediatrics',
      image: '/images/doctors/doctor3.jpg',
      experience: '10 years',
      education: 'Stanford University',
      languages: ['English', 'Spanish', 'French'],
      rating: 4.9,
      patients: 1800,
      availability: 'Available Today',
      nextAvailable: 'Today'
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialty: 'Orthopedics',
      image: '/images/doctors/doctor4.jpg',
      experience: '20 years',
      education: 'Mayo Clinic',
      languages: ['English', 'German'],
      rating: 5.0,
      patients: 2500,
      availability: 'This Week',
      nextAvailable: 'Wed, 2:00 PM'
    },
    {
      id: 5,
      name: 'Dr. Lisa Thompson',
      specialty: 'Dermatology',
      image: '/images/doctors/doctor5.jpg',
      experience: '8 years',
      education: 'Yale University',
      languages: ['English'],
      rating: 4.7,
      patients: 900,
      availability: 'Available Today',
      nextAvailable: 'Today'
    },
    {
      id: 6,
      name: 'Dr. Robert Martinez',
      specialty: 'Gynecology',
      image: '/images/doctors/doctor6.jpg',
      experience: '14 years',
      education: 'UCSF Medical Center',
      languages: ['English', 'Spanish'],
      rating: 4.8,
      patients: 1600,
      availability: 'Tomorrow',
      nextAvailable: 'Tomorrow'
    },
    {
      id: 7,
      name: 'Dr. David Kim',
      specialty: 'Oncology',
      image: '/images/doctors/doctor7.jpg',
      experience: '18 years',
      education: 'MD Anderson Cancer Center',
      languages: ['English', 'Korean'],
      rating: 4.9,
      patients: 2000,
      availability: 'This Week',
      nextAvailable: 'Thu, 10:00 AM'
    },
    {
      id: 8,
      name: 'Dr. Maria Garcia',
      specialty: 'Internal Medicine',
      image: '/images/doctors/doctor8.jpg',
      experience: '11 years',
      education: 'Columbia University',
      languages: ['English', 'Spanish', 'Portuguese'],
      rating: 4.8,
      patients: 1300,
      availability: 'Available Today',
      nextAvailable: 'Today'
    }
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty;
    const matchesLanguage = selectedLanguage === 'All' || doctor.languages.includes(selectedLanguage);
    
    return matchesSearch && matchesSpecialty && matchesLanguage;
  });

  const getAvailabilityClass = (availability) => {
    if (availability.includes('Today')) return styles.availableToday;
    if (availability.includes('Tomorrow')) return styles.availableTomorrow;
    return styles.availableWeek;
  };

  return (
    <div className={styles.doctorsPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>Find a Doctor</h1>
          <p>Search our network of expert physicians</p>
        </div>
      </section>

      {/* Search Section */}
      <section className={styles.searchSection}>
        <div className={styles.container}>
          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search by doctor name or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
            <div className={styles.filters}>
              <select 
                value={selectedSpecialty} 
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className={styles.filterSelect}
              >
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>{specialty}</option>
                ))}
              </select>
              <select 
                value={selectedLanguage} 
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className={styles.filterSelect}
              >
                {languages.map(language => (
                  <option key={language} value={language}>{language}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className={styles.doctorsGrid}>
        <div className={styles.container}>
          <p className={styles.resultsCount}>
            {filteredDoctors.length} doctors found
          </p>
          
          <div className={styles.grid}>
            {filteredDoctors.map(doctor => (
              <div key={doctor.id} className={styles.doctorCard}>
                <div className={styles.cardHeader}>
                  <div className={styles.imageContainer}>
                    <Image 
                      src={doctor.image}
                      alt={doctor.name}
                      width={200}
                      height={200}
                      className={styles.doctorImage}
                    />
                  </div>
                  <div className={styles.rating}>
                    <span className={styles.stars}>★</span>
                    <span>{doctor.rating}</span>
                    <span className={styles.reviewCount}>({doctor.patients})</span>
                  </div>
                </div>
                
                <div className={styles.cardBody}>
                  <h3>{doctor.name}</h3>
                  <p className={styles.specialty}>{doctor.specialty}</p>
                  
                  <div className={styles.details}>
                    <div className={styles.detail}>
                      <span className={styles.detailIcon}>🎓</span>
                      <span>{doctor.education}</span>
                    </div>
                    <div className={styles.detail}>
                      <span className={styles.detailIcon}>⏳</span>
                      <span>{doctor.experience}</span>
                    </div>
                    <div className={styles.detail}>
                      <span className={styles.detailIcon}>🗣️</span>
                      <span>{doctor.languages.join(', ')}</span>
                    </div>
                  </div>
                  
                  <div className={`${styles.availability} ${getAvailabilityClass(doctor.availability)}`}>
                    <span className={styles.availabilityDot}></span>
                    <span>Available {doctor.nextAvailable}</span>
                  </div>
                </div>
                
                <div className={styles.cardFooter}>
                  <Link href={`/doctors/${doctor.id}`} className={styles.viewProfile}>
                    View Profile
                  </Link>
                  <Link href={`/appointments/book?doctor=${doctor.id}`} className={styles.bookAppointment}>
                    Book Appointment
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          {filteredDoctors.length === 0 && (
            <div className={styles.noResults}>
              <p>No doctors found matching your criteria.</p>
              <button onClick={() => {
                setSearchTerm('');
                setSelectedSpecialty('All');
                setSelectedLanguage('All');
              }} className={styles.clearFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Our Doctors */}
      <section className={styles.whyChoose}>
        <div className={styles.container}>
          <h2>Why Choose Our Doctors</h2>
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <h3>Board Certified</h3>
              <p>All our doctors are board-certified in their specialties</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <h3>Years of Experience</h3>
              <p>Average 15+ years of clinical experience</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <h3>Patient-Centered</h3>
              <p>Dedicated to providing personalized care</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <h3>Multi-Lingual</h3>
              <p>Doctors who speak your language</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}