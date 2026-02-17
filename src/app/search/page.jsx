// src/app/search/page.jsx
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import styles from './search.module.css';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(initialQuery);
  const [searchResults, setSearchResults] = useState({
    doctors: [],
    services: [],
    blog: [],
    pages: []
  });
  const [isSearching, setIsSearching] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  // Mock data - in real app, fetch from API
  useEffect(() => {
    if (query.trim()) {
      performSearch();
    }
  }, [query]);

  const performSearch = async () => {
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      // Mock results
      setSearchResults({
        doctors: [
          {
            id: 1,
            name: 'Dr. Sarah Johnson',
            specialty: 'Cardiology',
            image: '/images/doctors/doctor1.jpg',
            match: 'high'
          },
          {
            id: 2,
            name: 'Dr. Michael Chen',
            specialty: 'Neurology',
            image: '/images/doctors/doctor2.jpg',
            match: 'medium'
          }
        ],
        services: [
          {
            id: 1,
            name: 'Cardiology',
            description: 'Comprehensive heart care services',
            url: '/services/cardiology',
            match: 'high'
          },
          {
            id: 2,
            name: 'Emergency Care',
            description: '24/7 emergency medical services',
            url: '/services/emergency',
            match: 'medium'
          }
        ],
        blog: [
          {
            id: 1,
            title: '10 Signs You Should See a Cardiologist',
            excerpt: 'Learn about warning signs for heart problems',
            date: '2024-02-15',
            url: '/blog/1',
            match: 'high'
          }
        ],
        pages: [
          {
            id: 1,
            title: 'About Us',
            description: 'Learn about our hospital and mission',
            url: '/about',
            match: 'medium'
          },
          {
            id: 2,
            title: 'Contact Us',
            description: 'Get in touch with our team',
            url: '/contact',
            match: 'low'
          }
        ]
      });
      setIsSearching(false);
    }, 1000);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      performSearch();
      // Update URL with search query
      window.history.pushState({}, '', `/search?q=${encodeURIComponent(query)}`);
    }
  };

  const getResultCount = () => {
    const counts = {
      all: Object.values(searchResults).flat().length,
      doctors: searchResults.doctors.length,
      services: searchResults.services.length,
      blog: searchResults.blog.length,
      pages: searchResults.pages.length
    };
    return counts[activeTab];
  };

  const renderResults = () => {
    if (activeTab === 'all') {
      return (
        <>
          {searchResults.doctors.length > 0 && (
            <div className={styles.resultCategory}>
              <h3>Doctors ({searchResults.doctors.length})</h3>
              <div className={styles.categoryResults}>
                {searchResults.doctors.map(doctor => (
                  <Link href={`/doctors/${doctor.id}`} key={doctor.id} className={styles.resultItem}>
                    <Image 
                      src={doctor.image}
                      alt={doctor.name}
                      width={60}
                      height={60}
                      className={styles.resultImage}
                    />
                    <div className={styles.resultInfo}>
                      <h4>{doctor.name}</h4>
                      <p>{doctor.specialty}</p>
                    </div>
                    <span className={`${styles.matchBadge} ${styles[doctor.match]}`}>
                      {doctor.match} match
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {searchResults.services.length > 0 && (
            <div className={styles.resultCategory}>
              <h3>Services ({searchResults.services.length})</h3>
              <div className={styles.categoryResults}>
                {searchResults.services.map(service => (
                  <Link href={service.url} key={service.id} className={styles.resultItem}>
                    <div className={styles.resultInfo}>
                      <h4>{service.name}</h4>
                      <p>{service.description}</p>
                    </div>
                    <span className={`${styles.matchBadge} ${styles[service.match]}`}>
                      {service.match} match
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {searchResults.blog.length > 0 && (
            <div className={styles.resultCategory}>
              <h3>Blog Posts ({searchResults.blog.length})</h3>
              <div className={styles.categoryResults}>
                {searchResults.blog.map(post => (
                  <Link href={post.url} key={post.id} className={styles.resultItem}>
                    <div className={styles.resultInfo}>
                      <h4>{post.title}</h4>
                      <p>{post.excerpt}</p>
                      <span className={styles.resultDate}>{post.date}</span>
                    </div>
                    <span className={`${styles.matchBadge} ${styles[post.match]}`}>
                      {post.match} match
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {searchResults.pages.length > 0 && (
            <div className={styles.resultCategory}>
              <h3>Pages ({searchResults.pages.length})</h3>
              <div className={styles.categoryResults}>
                {searchResults.pages.map(page => (
                  <Link href={page.url} key={page.id} className={styles.resultItem}>
                    <div className={styles.resultInfo}>
                      <h4>{page.title}</h4>
                      <p>{page.description}</p>
                    </div>
                    <span className={`${styles.matchBadge} ${styles[page.match]}`}>
                      {page.match} match
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </>
      );
    }

    // Tab-specific results
    const results = searchResults[activeTab];
    return (
      <div className={styles.tabResults}>
        {results.map(item => {
          switch(activeTab) {
            case 'doctors':
              return (
                <Link href={`/doctors/${item.id}`} key={item.id} className={styles.resultItem}>
                  <Image 
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className={styles.resultImage}
                  />
                  <div className={styles.resultInfo}>
                    <h4>{item.name}</h4>
                    <p>{item.specialty}</p>
                  </div>
                </Link>
              );
            case 'services':
              return (
                <Link href={item.url} key={item.id} className={styles.resultItem}>
                  <div className={styles.resultInfo}>
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                  </div>
                </Link>
              );
            case 'blog':
              return (
                <Link href={item.url} key={item.id} className={styles.resultItem}>
                  <div className={styles.resultInfo}>
                    <h4>{item.title}</h4>
                    <p>{item.excerpt}</p>
                    <span className={styles.resultDate}>{item.date}</span>
                  </div>
                </Link>
              );
            case 'pages':
              return (
                <Link href={item.url} key={item.id} className={styles.resultItem}>
                  <div className={styles.resultInfo}>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </Link>
              );
            default:
              return null;
          }
        })}
      </div>
    );
  };

  return (
    <div className={styles.searchPage}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1>Search Results</h1>
          <p>Find what you're looking for on our website</p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="text"
            placeholder="Search for doctors, services, articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.searchInput}
            autoFocus
          />
          <button type="submit" className={styles.searchBtn}>
            {isSearching ? 'Searching...' : 'Search'}
          </button>
        </form>

        {/* Results */}
        {query && (
          <div className={styles.results}>
            {!isSearching && getResultCount() === 0 ? (
              <div className={styles.noResults}>
                <div className={styles.noResultsIcon}>🔍</div>
                <h2>No results found</h2>
                <p>We couldn't find any matches for "{query}"</p>
                <p className={styles.suggestions}>
                  Try different keywords or browse our{' '}
                  <Link href="/sitemap">sitemap</Link>
                </p>
              </div>
            ) : (
              <>
                {/* Result count */}
                <div className={styles.resultCount}>
                  {getResultCount()} results found for "{query}"
                </div>

                {/* Tabs */}
                <div className={styles.tabs}>
                  <button
                    className={`${styles.tab} ${activeTab === 'all' ? styles.active : ''}`}
                    onClick={() => setActiveTab('all')}
                  >
                    All ({getResultCount()})
                  </button>
                  <button
                    className={`${styles.tab} ${activeTab === 'doctors' ? styles.active : ''}`}
                    onClick={() => setActiveTab('doctors')}
                  >
                    Doctors ({searchResults.doctors.length})
                  </button>
                  <button
                    className={`${styles.tab} ${activeTab === 'services' ? styles.active : ''}`}
                    onClick={() => setActiveTab('services')}
                  >
                    Services ({searchResults.services.length})
                  </button>
                  <button
                    className={`${styles.tab} ${activeTab === 'blog' ? styles.active : ''}`}
                    onClick={() => setActiveTab('blog')}
                  >
                    Blog ({searchResults.blog.length})
                  </button>
                  <button
                    className={`${styles.tab} ${activeTab === 'pages' ? styles.active : ''}`}
                    onClick={() => setActiveTab('pages')}
                  >
                    Pages ({searchResults.pages.length})
                  </button>
                </div>

                {/* Results list */}
                <div className={styles.resultsList}>
                  {isSearching ? (
                    <div className={styles.loading}>
                      <div className={styles.spinner}></div>
                      <p>Searching...</p>
                    </div>
                  ) : (
                    renderResults()
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* Popular Searches */}
        {!query && (
          <div className={styles.popularSearches}>
            <h2>Popular Searches</h2>
            <div className={styles.popularGrid}>
              <Link href="/search?q=cardiology" className={styles.popularItem}>
                Cardiology
              </Link>
              <Link href="/search?q=appointment" className={styles.popularItem}>
                Appointment
              </Link>
              <Link href="/search?q=emergency" className={styles.popularItem}>
                Emergency
              </Link>
              <Link href="/search?q=pediatrics" className={styles.popularItem}>
                Pediatrics
              </Link>
              <Link href="/search?q=insurance" className={styles.popularItem}>
                Insurance
              </Link>
              <Link href="/search?q=billing" className={styles.popularItem}>
                Billing
              </Link>
            </div>
          </div>
        )}

        {/* Quick Links */}
        <div className={styles.quickLinks}>
          <h2>Quick Links</h2>
          <div className={styles.linksGrid}>
            <Link href="/doctors">Browse All Doctors</Link>
            <Link href="/services">View All Services</Link>
            <Link href="/blog">Read Our Blog</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/sitemap">Sitemap</Link>
          </div>
        </div>
      </div>
    </div>
  );
}