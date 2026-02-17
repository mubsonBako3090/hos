// src/app/pricing/page.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './pricing.module.css';

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const packages = [
    {
      name: 'Basic Care',
      price: { monthly: 49, annually: 470 },
      description: 'Essential healthcare coverage for individuals',
      features: [
        'Annual check-up',
        'Basic lab tests',
        '2 specialist consultations',
        'Prescription discounts',
        '24/7 nurse hotline'
      ],
      notIncluded: [
        'Emergency care',
        'Surgery coverage',
        'Hospital stay'
      ],
      popular: false,
      color: '#667eea'
    },
    {
      name: 'Family Plus',
      price: { monthly: 129, annually: 1238 },
      description: 'Comprehensive coverage for the whole family',
      features: [
        'All Basic Care features',
        'Emergency room visits',
        'Pediatric care',
        'Maternity coverage',
        'Dental & vision',
        'Mental health services',
        'Prescription coverage'
      ],
      notIncluded: [
        'Major surgery',
        'Specialist procedures'
      ],
      popular: true,
      color: '#764ba2'
    },
    {
      name: 'Premium Complete',
      price: { monthly: 249, annually: 2390 },
      description: 'Full coverage with zero deductible',
      features: [
        'All Family Plus features',
        'Surgery coverage',
        'Hospital stays',
        'Specialist procedures',
        'Physical therapy',
        'Medical equipment',
        'International coverage',
        'Executive health program'
      ],
      notIncluded: [],
      popular: false,
      color: '#9f7aea'
    }
  ];

  const oneTimeServices = [
    {
      service: 'General Consultation',
      price: '$150',
      duration: '30 mins',
      description: 'Standard doctor visit'
    },
    {
      service: 'Specialist Consultation',
      price: '$250',
      duration: '45 mins',
      description: 'Visit with a specialist'
    },
    {
      service: 'Emergency Room Visit',
      price: '$500',
      duration: 'Varies',
      description: '24/7 emergency care'
    },
    {
      service: 'Basic Blood Work',
      price: '$75',
      duration: '24 hours',
      description: 'Standard lab tests'
    },
    {
      service: 'X-Ray',
      price: '$200',
      duration: '30 mins',
      description: 'Digital X-ray imaging'
    },
    {
      service: 'MRI Scan',
      price: '$1,200',
      duration: '60 mins',
      description: 'Advanced imaging'
    },
    {
      service: 'Physical Therapy',
      price: '$100',
      duration: '60 mins',
      description: 'Per session'
    },
    {
      service: 'Dental Cleaning',
      price: '$120',
      duration: '45 mins',
      description: 'Includes X-rays'
    }
  ];

  const insuranceAccepted = [
    'Blue Cross Blue Shield',
    'Aetna',
    'Cigna',
    'UnitedHealthcare',
    'Medicare',
    'Medicaid',
    'Humana',
    'Kaiser Permanente'
  ];

  return (
    <div className={styles.pricingPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>Simple, Transparent Pricing</h1>
          <p>Choose the plan that works best for you and your family</p>
        </div>
      </section>

      {/* Billing Toggle */}
      <section className={styles.billingToggle}>
        <div className={styles.container}>
          <div className={styles.toggleContainer}>
            <button
              className={`${styles.toggleBtn} ${billingCycle === 'monthly' ? styles.active : ''}`}
              onClick={() => setBillingCycle('monthly')}
            >
              Monthly Billing
            </button>
            <button
              className={`${styles.toggleBtn} ${billingCycle === 'annually' ? styles.active : ''}`}
              onClick={() => setBillingCycle('annually')}
            >
              Annual Billing
              <span className={styles.saveBadge}>Save 20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className={styles.pricingCards}>
        <div className={styles.container}>
          <div className={styles.cardsGrid}>
            {packages.map((pkg, index) => (
              <div 
                key={index} 
                className={`${styles.card} ${pkg.popular ? styles.popular : ''}`}
                style={{ '--card-color': pkg.color }}
              >
                {pkg.popular && <div className={styles.popularBadge}>Most Popular</div>}
                <div className={styles.cardHeader}>
                  <h3>{pkg.name}</h3>
                  <div className={styles.price}>
                    <span className={styles.currency}>$</span>
                    <span className={styles.amount}>{pkg.price[billingCycle]}</span>
                    <span className={styles.period}>/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                  <p className={styles.description}>{pkg.description}</p>
                </div>
                
                <div className={styles.cardBody}>
                  <ul className={styles.features}>
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className={styles.included}>
                        <span className={styles.check}>✓</span> {feature}
                      </li>
                    ))}
                    {pkg.notIncluded.map((feature, idx) => (
                      <li key={idx} className={styles.notIncluded}>
                        <span className={styles.cross}>✗</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className={styles.cardFooter}>
                  <Link href="/register" className={styles.selectBtn}>
                    Select Plan
                  </Link>
                  <p className={styles.guarantee}>✓ 30-day money-back guarantee</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* One-Time Services */}
      <section className={styles.oneTimeServices}>
        <div className={styles.container}>
          <h2>One-Time Services</h2>
          <p className={styles.sectionSubtitle}>Pay as you go - no commitment required</p>
          
          <div className={styles.servicesGrid}>
            {oneTimeServices.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceInfo}>
                  <h3>{service.service}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                  <span className={styles.serviceDuration}>⏱️ {service.duration}</span>
                </div>
                <div className={styles.servicePrice}>
                  <span className={styles.priceTag}>{service.price}</span>
                  <button className={styles.bookNow}>Book Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Section */}
      <section className={styles.insurance}>
        <div className={styles.container}>
          <div className={styles.insuranceContent}>
            <h2>Insurance Accepted</h2>
            <p>We work with most major insurance providers</p>
            <div className={styles.insuranceGrid}>
              {insuranceAccepted.map((insurance, index) => (
                <div key={index} className={styles.insuranceItem}>
                  {insurance}
                </div>
              ))}
            </div>
            <p className={styles.insuranceNote}>
              Not sure about your coverage? <Link href="/contact">Contact us</Link> for assistance
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faq}>
        <div className={styles.container}>
          <h2>Frequently Asked Questions</h2>
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}>
              <h3>What's not covered in the Basic plan?</h3>
              <p>The Basic plan covers preventive care and basic consultations. Emergency services and hospital stays require an upgraded plan.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Can I change plans later?</h3>
              <p>Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of the next billing cycle.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Do you offer family discounts?</h3>
              <p>Our Family Plus plan offers the best value for families of 4 or more, with significant savings compared to individual plans.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Is there a waiting period?</h3>
              <p>Coverage begins immediately for most services. Some specialized procedures may have a short waiting period.</p>
            </div>
          </div>
          <div className={styles.viewAllFaq}>
            <Link href="/faq" className={styles.viewAllBtn}>View All FAQs →</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2>Still Have Questions?</h2>
          <p>Our team is here to help you choose the right plan</p>
          <div className={styles.ctaButtons}>
            <Link href="/contact" className={styles.contactBtn}>
              Contact Us
            </Link>
            <Link href="/appointments" className={styles.consultBtn}>
              Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}