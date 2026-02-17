// src/app/faq/page.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './faq.module.css';

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openItems, setOpenItems] = useState({});

  const categories = [
    { id: 'all', name: 'All Questions', icon: '📋' },
    { id: 'appointments', name: 'Appointments', icon: '📅' },
    { id: 'billing', name: 'Billing & Insurance', icon: '💰' },
    { id: 'services', name: 'Medical Services', icon: '🏥' },
    { id: 'records', name: 'Medical Records', icon: '📄' },
    { id: 'visiting', name: 'Visiting a Patient', icon: '👥' },
    { id: 'emergency', name: 'Emergency Care', icon: '🚑' },
    { id: 'telehealth', name: 'Telehealth', icon: '📹' }
  ];

  const faqs = {
    appointments: [
      {
        id: 1,
        question: 'How do I schedule an appointment?',
        answer: 'You can schedule an appointment through our online patient portal, by calling our appointment line at (555) 123-4567, or by visiting our hospital in person. Online booking is available 24/7.'
      },
      {
        id: 2,
        question: 'What should I bring to my appointment?',
        answer: 'Please bring your ID, insurance card, list of current medications, any relevant medical records, and a form of payment for co-pays. If you\'re a new patient, arrive 15 minutes early to complete paperwork.'
      },
      {
        id: 3,
        question: 'How do I cancel or reschedule an appointment?',
        answer: 'You can cancel or reschedule through our patient portal or by calling us at least 24 hours before your appointment to avoid cancellation fees.'
      },
      {
        id: 4,
        question: 'Do you offer same-day appointments?',
        answer: 'Yes, we reserve same-day appointments for urgent but non-emergency conditions. Call our appointment line in the morning to check availability.'
      }
    ],
    billing: [
      {
        id: 5,
        question: 'What insurance plans do you accept?',
        answer: 'We accept most major insurance plans including Blue Cross, Aetna, Cigna, UnitedHealthcare, Medicare, and Medicaid. Contact our billing department to verify your specific coverage.'
      },
      {
        id: 6,
        question: 'How do I pay my bill?',
        answer: 'You can pay online through our patient portal, by phone, by mail, or in person at our billing office. We accept all major credit cards and offer payment plans for eligible patients.'
      },
      {
        id: 7,
        question: 'Do you offer payment plans?',
        answer: 'Yes, we offer interest-free payment plans for patients who qualify. Contact our financial counseling department to discuss your options.'
      },
      {
        id: 8,
        question: 'What if I can\'t afford my medical bills?',
        answer: 'We offer financial assistance programs for eligible patients. Our financial counselors can help you apply for charity care or government programs.'
      }
    ],
    services: [
      {
        id: 9,
        question: 'What medical services do you provide?',
        answer: 'We offer comprehensive medical services including emergency care, surgery, cardiology, neurology, pediatrics, orthopedics, diagnostic imaging, laboratory services, and more. Visit our Services page for a complete list.'
      },
      {
        id: 10,
        question: 'Do you have a pharmacy on-site?',
        answer: 'Yes, we have a full-service pharmacy in our main lobby, open Monday-Friday 8am-8pm and Saturday 9am-5pm. Discharge prescriptions can be filled before you leave.'
      },
      {
        id: 11,
        question: 'Are your doctors board certified?',
        answer: 'All our physicians are board certified in their specialties and undergo regular continuing education to stay current with medical advances.'
      }
    ],
    records: [
      {
        id: 12,
        question: 'How do I get a copy of my medical records?',
        answer: 'You can request medical records through our patient portal, by submitting a written request to our Health Information Management department, or by completing a release form in person.'
      },
      {
        id: 13,
        question: 'How long does it take to get medical records?',
        answer: 'Standard requests are processed within 5-7 business days. Expedited requests may be available for urgent needs.'
      },
      {
        id: 14,
        question: 'Is there a fee for medical records?',
        answer: 'A nominal fee may apply for copies of medical records, as permitted by state law. There is no charge for records sent directly to another healthcare provider.'
      }
    ],
    visiting: [
      {
        id: 15,
        question: 'What are your visiting hours?',
        answer: 'General visiting hours are 10am-8pm daily. ICU and specialty units may have different hours. Check with the nursing station for specific unit policies.'
      },
      {
        id: 16,
        question: 'How many visitors can a patient have?',
        answer: 'Patients may have up to 2 visitors at a time. Children under 12 must be accompanied by an adult and may have restrictions in some units.'
      },
      {
        id: 17,
        question: 'Is there parking for visitors?',
        answer: 'Yes, we have a parking garage and outdoor lots. The first 30 minutes are free, with reasonable daily rates. Valet parking is available for $5.'
      }
    ],
    emergency: [
      {
        id: 18,
        question: 'When should I go to the emergency room?',
        answer: 'Go to the ER for life-threatening conditions, severe chest pain, difficulty breathing, uncontrolled bleeding, head injuries, or sudden severe pain. For non-emergencies, consider urgent care or your primary care physician.'
      },
      {
        id: 19,
        question: 'How long is the ER wait time?',
        answer: 'Wait times vary based on patient volume and acuity. Patients are seen based on the severity of their condition, not arrival time. You can check current ER wait times on our website.'
      },
      {
        id: 20,
        question: 'Do you have a pediatric emergency department?',
        answer: 'Yes, we have a dedicated pediatric emergency department staffed by specialists in pediatric emergency medicine.'
      }
    ],
    telehealth: [
      {
        id: 21,
        question: 'How do telehealth appointments work?',
        answer: 'After scheduling, you\'ll receive a link to join a secure video call with your provider. You\'ll need a device with camera and internet connection.'
      },
      {
        id: 22,
        question: 'What conditions can be treated via telehealth?',
        answer: 'Many conditions can be treated via telehealth including cold/flu symptoms, skin conditions, medication management, follow-up visits, and mental health counseling.'
      },
      {
        id: 23,
        question: 'Is telehealth covered by insurance?',
        answer: 'Most insurance plans now cover telehealth services. Check with your insurance provider for specific coverage details.'
      }
    ]
  };

  const toggleItem = (id) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const allFaqs = Object.values(faqs).flat();
  
  const filteredFaqs = allFaqs.filter(faq => 
    (activeCategory === 'all' || faqs[activeCategory]?.some(f => f.id === faq.id)) &&
    (faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
     faq.answer.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className={styles.faqPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about our services</p>
          
          {/* Search */}
          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Search your question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button>🔍 Search</button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categories}>
        <div className={styles.container}>
          <div className={styles.categoriesGrid}>
            {categories.map(category => (
              <button
                key={category.id}
                className={`${styles.categoryCard} ${activeCategory === category.id ? styles.active : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className={styles.categoryIcon}>{category.icon}</span>
                <span className={styles.categoryName}>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className={styles.faqList}>
        <div className={styles.container}>
          {filteredFaqs.length > 0 ? (
            <div className={styles.faqItems}>
              {filteredFaqs.map(faq => (
                <div key={faq.id} className={styles.faqItem}>
                  <button
                    className={styles.faqQuestion}
                    onClick={() => toggleItem(faq.id)}
                  >
                    <span>{faq.question}</span>
                    <span className={styles.faqIcon}>
                      {openItems[faq.id] ? '−' : '+'}
                    </span>
                  </button>
                  {openItems[faq.id] && (
                    <div className={styles.faqAnswer}>
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>
              <p>No questions found matching your search.</p>
              <button onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }} className={styles.clearBtn}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className={styles.stillQuestions}>
        <div className={styles.container}>
          <div className={styles.questionsCard}>
            <h2>Still Have Questions?</h2>
            <p>Can't find the answer you're looking for? We're here to help.</p>
            <div className={styles.contactOptions}>
              <Link href="/contact" className={styles.contactBtn}>
                Contact Us
              </Link>
              <Link href="/appointments" className={styles.appointmentBtn}>
                Book Appointment
              </Link>
            </div>
            <div className={styles.quickContact}>
              <p>Or call us: <strong>(555) 123-4567</strong></p>
              <p>Email: <strong>support@medicareplus.com</strong></p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Chat */}
      <div className={styles.liveChat}>
        <button className={styles.chatBtn}>
          <span className={styles.chatIcon}>💬</span>
          Live Chat
        </button>
      </div>
    </div>
  );
}