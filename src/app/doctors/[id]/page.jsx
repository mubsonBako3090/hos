// src/app/doctors/[id]/page.jsx
'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import styles from './doctor-profile.module.css';

export default function DoctorProfilePage() {
  const params = useParams();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  // Mock data - in real app, fetch based on params.id
  const doctor = {
    id: params.id,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    image: '/images/doctors/doctor1.jpg',
    experience: '15 years',
    education: [
      { degree: 'MD, Harvard Medical School', year: '2008' },
      { degree: 'Residency in Internal Medicine, Mass General', year: '2011' },
      { degree: 'Fellowship in Cardiology, Cleveland Clinic', year: '2014' }
    ],
    certifications: [
      'American Board of Internal Medicine',
      'American Board of Cardiology',
      'Advanced Cardiac Life Support (ACLS)'
    ],
    languages: ['English', 'Spanish'],
    rating: 4.9,
    patients: 1500,
    about: 'Dr. Sarah Johnson is a highly skilled cardiologist with over 15 years of experience in treating complex cardiac conditions. She specializes in preventive cardiology, heart failure management, and cardiac imaging. Dr. Johnson is known for her compassionate approach and dedication to patient education.',
    specialties: [
      'Preventive Cardiology',
      'Heart Failure Management',
      'Cardiac Imaging',
      'Hypertension',
      'Lipid Disorders'
    ],
    affiliations: [
      'American Heart Association',
      'American College of Cardiology',
      'Massachusetts Medical Society'
    ],
    awards: [
      'Top Cardiologist Award 2022',
      'Excellence in Patient Care 2020',
      'Research Achievement Award 2018'
    ],
    availability: {
      monday: ['9:00 AM', '10:00 AM', '2:00 PM', '3:00 PM'],
      tuesday: ['9:00 AM', '11:00 AM', '1:00 PM', '4:00 PM'],
      wednesday: ['10:00 AM', '12:00 PM', '2:00 PM', '3:30 PM'],
      thursday: ['9:00 AM', '10:30 AM', '1:30 PM', '4:00 PM'],
      friday: ['9:00 AM', '11:00 AM', '2:00 PM', '3:00 PM']
    },
    reviews: [
      {
        id: 1,
        patient: 'John D.',
        rating: 5,
        date: '2024-01-15',
        comment: 'Dr. Johnson is amazing! She took the time to explain everything and made me feel comfortable.'
      },
      {
        id: 2,
        patient: 'Mary S.',
        rating: 5,
        date: '2024-01-10',
        comment: 'Very knowledgeable and caring. The best cardiologist I\'ve ever seen.'
      },
      {
        id: 3,
        patient: 'Robert M.',
        rating: 4,
        date: '2024-01-05',
        comment: 'Great doctor, very thorough. Wait times can be a bit long sometimes.'
      }
    ]
  };

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'
  ];

  return (
    <div className={styles.profilePage}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> / <Link href="/doctors">Doctors</Link> / <span>{doctor.name}</span>
        </div>

        <div className={styles.profileGrid}>
          {/* Left Column - Doctor Info */}
          <div className={styles.leftColumn}>
            <div className={styles.doctorCard}>
              <div className={styles.doctorHeader}>
                <div className={styles.imageWrapper}>
                  <Image 
                    src={doctor.image}
                    alt={doctor.name}
                    width={200}
                    height={200}
                    className={styles.doctorImage}
                  />
                </div>
                <div className={styles.doctorInfo}>
                  <h1>{doctor.name}</h1>
                  <p className={styles.specialty}>{doctor.specialty}</p>
                  <div className={styles.rating}>
                    <span className={styles.stars}>★</span>
                    <span className={styles.ratingValue}>{doctor.rating}</span>
                    <span className={styles.reviewCount}>({doctor.patients} patients)</span>
                  </div>
                  <div className={styles.stats}>
                    <div className={styles.stat}>
                      <span className={styles.statValue}>{doctor.experience}</span>
                      <span className={styles.statLabel}>Experience</span>
                    </div>
                    <div className={styles.stat}>
                      <span className={styles.statValue}>{doctor.patients}+</span>
                      <span className={styles.statLabel}>Patients</span>
                    </div>
                    <div className={styles.stat}>
                      <span className={styles.statValue}>{doctor.languages.length}</span>
                      <span className={styles.statLabel}>Languages</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.quickActions}>
                <button className={styles.messageBtn}>📧 Message</button>
                <button className={styles.videoBtn}>📹 Video Consult</button>
              </div>
            </div>

            {/* About Section */}
            <div className={styles.section}>
              <h2>About Dr. {doctor.name.split(' ')[1]}</h2>
              <p className={styles.about}>{doctor.about}</p>
            </div>

            {/* Education & Training */}
            <div className={styles.section}>
              <h2>Education & Training</h2>
              <ul className={styles.educationList}>
                {doctor.education.map((item, index) => (
                  <li key={index}>
                    <span className={styles.eduDegree}>{item.degree}</span>
                    <span className={styles.eduYear}>{item.year}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specialties */}
            <div className={styles.section}>
              <h2>Specialties</h2>
              <div className={styles.specialtiesGrid}>
                {doctor.specialties.map((specialty, index) => (
                  <span key={index} className={styles.specialtyTag}>{specialty}</span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className={styles.section}>
              <h2>Certifications</h2>
              <ul className={styles.certList}>
                {doctor.certifications.map((cert, index) => (
                  <li key={index}>✓ {cert}</li>
                ))}
              </ul>
            </div>

            {/* Professional Affiliations */}
            <div className={styles.section}>
              <h2>Professional Affiliations</h2>
              <ul className={styles.affiliationsList}>
                {doctor.affiliations.map((affiliation, index) => (
                  <li key={index}>• {affiliation}</li>
                ))}
              </ul>
            </div>

            {/* Awards */}
            <div className={styles.section}>
              <h2>Awards & Recognition</h2>
              <ul className={styles.awardsList}>
                {doctor.awards.map((award, index) => (
                  <li key={index}>🏆 {award}</li>
                ))}
              </ul>
            </div>

            {/* Reviews */}
            <div className={styles.section}>
              <h2>Patient Reviews</h2>
              {doctor.reviews.map(review => (
                <div key={review.id} className={styles.reviewCard}>
                  <div className={styles.reviewHeader}>
                    <span className={styles.reviewer}>{review.patient}</span>
                    <span className={styles.reviewDate}>{review.date}</span>
                  </div>
                  <div className={styles.reviewRating}>
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                  <p className={styles.reviewComment}>{review.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Booking */}
          <div className={styles.rightColumn}>
            <div className={styles.bookingCard}>
              <h2>Book Appointment</h2>
              
              {/* Date Selection */}
              <div className={styles.dateSelection}>
                <label>Select Date</label>
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className={styles.dateInput}
                />
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <div className={styles.timeSlots}>
                  <label>Available Time Slots</label>
                  <div className={styles.slotsGrid}>
                    {timeSlots.map(time => (
                      <button
                        key={time}
                        className={`${styles.timeSlot} ${selectedTime === time ? styles.selected : ''}`}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Appointment Type */}
              <div className={styles.appointmentType}>
                <label>Appointment Type</label>
                <select className={styles.typeSelect}>
                  <option>In-Person Visit</option>
                  <option>Video Consultation</option>
                  <option>Phone Consultation</option>
                </select>
              </div>

              {/* Book Button */}
              {selectedDate && selectedTime && (
                <Link 
                  href={`/appointments/confirm?doctor=${doctor.id}&date=${selectedDate}&time=${selectedTime}`}
                  className={styles.bookBtn}
                >
                  Confirm Booking
                </Link>
              )}

              {/* Insurance Info */}
              <div className={styles.insuranceInfo}>
                <p>✓ Accepts most major insurance plans</p>
                <Link href="/insurance" className={styles.insuranceLink}>
                  Check your coverage
                </Link>
              </div>
            </div>

            {/* Location Info */}
            <div className={styles.locationCard}>
              <h3>📍 Location</h3>
              <p>Main Hospital - Cardiology Department</p>
              <p>123 Healthcare Avenue, Medical City</p>
              <div className={styles.directions}>
                <Link href="#" className={styles.directionLink}>Get Directions</Link>
              </div>
            </div>

            {/* Contact Info */}
            <div className={styles.contactCard}>
              <h3>📞 Contact</h3>
              <p>Office: (555) 123-4567</p>
              <p>Email: dr.johnson@medicareplus.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}