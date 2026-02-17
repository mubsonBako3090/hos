// src/app/blog/page.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './blog.module.css';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Health Tips',
    'Medical News',
    'Wellness',
    'Nutrition',
    'Mental Health',
    'Prevention',
    'Patient Stories'
  ];

  const featuredPosts = [
    {
      id: 1,
      title: '10 Signs You Should See a Cardiologist',
      excerpt: 'Learn about the warning signs that indicate it\'s time to visit a heart specialist.',
      author: 'Dr. Sarah Johnson',
      date: '2024-02-15',
      category: 'Health Tips',
      image: '/images/blog/cardiology.jpg',
      readTime: '5 min read',
      views: 1234
    },
    {
      id: 2,
      title: 'Understanding Your Blood Test Results',
      excerpt: 'A comprehensive guide to interpreting common blood tests and what the numbers mean.',
      author: 'Dr. Michael Chen',
      date: '2024-02-10',
      category: 'Medical News',
      image: '/images/blog/blood-test.jpg',
      readTime: '8 min read',
      views: 2345
    },
    {
      id: 3,
      title: 'Mental Health Awareness: Breaking the Stigma',
      excerpt: 'Why mental health is just as important as physical health and how to seek help.',
      author: 'Dr. Emily Rodriguez',
      date: '2024-02-05',
      category: 'Mental Health',
      image: '/images/blog/mental-health.jpg',
      readTime: '6 min read',
      views: 3456
    }
  ];

  const recentPosts = [
    {
      id: 4,
      title: '5 Superfoods for Heart Health',
      excerpt: 'Discover the best foods to keep your heart healthy and strong.',
      author: 'Dr. James Wilson',
      date: '2024-02-01',
      category: 'Nutrition',
      image: '/images/blog/superfoods.jpg',
      readTime: '4 min read',
      views: 1567
    },
    {
      id: 5,
      title: 'Managing Diabetes During Holidays',
      excerpt: 'Tips for enjoying holiday meals while managing your blood sugar.',
      author: 'Dr. Lisa Thompson',
      date: '2024-01-28',
      category: 'Wellness',
      image: '/images/blog/diabetes.jpg',
      readTime: '7 min read',
      views: 1890
    },
    {
      id: 6,
      title: 'The Importance of Regular Check-ups',
      excerpt: 'Why preventive care is crucial for long-term health.',
      author: 'Dr. Robert Martinez',
      date: '2024-01-25',
      category: 'Prevention',
      image: '/images/blog/checkup.jpg',
      readTime: '5 min read',
      views: 2100
    },
    {
      id: 7,
      title: 'Understanding Vaccines for Children',
      excerpt: 'Everything parents need to know about childhood vaccinations.',
      author: 'Dr. Maria Garcia',
      date: '2024-01-20',
      category: 'Pediatrics',
      image: '/images/blog/vaccines.jpg',
      readTime: '10 min read',
      views: 2789
    },
    {
      id: 8,
      title: 'Yoga for Beginners: Start Your Journey',
      excerpt: 'Simple yoga poses for beginners to improve flexibility and reduce stress.',
      author: 'Dr. David Kim',
      date: '2024-01-18',
      category: 'Wellness',
      image: '/images/blog/yoga.jpg',
      readTime: '6 min read',
      views: 1456
    },
    {
      id: 9,
      title: 'Recognizing Stroke Symptoms FAST',
      excerpt: 'Learn the FAST method to identify stroke symptoms and save lives.',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-15',
      category: 'Medical News',
      image: '/images/blog/stroke.jpg',
      readTime: '4 min read',
      views: 4321
    }
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? recentPosts 
    : recentPosts.filter(post => post.category === selectedCategory);

  return (
    <div className={styles.blogPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>MediCare Plus Blog</h1>
          <p>Health insights, medical news, and wellness tips from our experts</p>
        </div>
      </section>

      {/* Featured Posts */}
      <section className={styles.featured}>
        <div className={styles.container}>
          <h2>Featured Articles</h2>
          <div className={styles.featuredGrid}>
            {featuredPosts.map(post => (
              <Link href={`/blog/${post.id}`} key={post.id} className={styles.featuredCard}>
                <div className={styles.featuredImage}>
                  <Image 
                    src={post.image}
                    alt={post.title}
                    width={400}
                    height={250}
                    className={styles.image}
                  />
                  <span className={styles.category}>{post.category}</span>
                </div>
                <div className={styles.featuredContent}>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className={styles.meta}>
                    <span className={styles.author}>By {post.author}</span>
                    <span className={styles.date}>{post.date}</span>
                    <span className={styles.readTime}>⏱️ {post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className={styles.blogContent}>
        <div className={styles.container}>
          <div className={styles.contentGrid}>
            {/* Main Content */}
            <div className={styles.mainContent}>
              {/* Categories */}
              <div className={styles.categories}>
                {categories.map(category => (
                  <button
                    key={category}
                    className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Posts Grid */}
              <div className={styles.postsGrid}>
                {filteredPosts.map(post => (
                  <Link href={`/blog/${post.id}`} key={post.id} className={styles.postCard}>
                    <div className={styles.postImage}>
                      <Image 
                        src={post.image}
                        alt={post.title}
                        width={300}
                        height={200}
                        className={styles.image}
                      />
                    </div>
                    <div className={styles.postContent}>
                      <span className={styles.postCategory}>{post.category}</span>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                      <div className={styles.postMeta}>
                        <span className={styles.postAuthor}>By {post.author}</span>
                        <span className={styles.postDate}>{post.date}</span>
                        <span className={styles.postViews}>👁️ {post.views}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              <div className={styles.pagination}>
                <button className={styles.pageBtn} disabled>← Previous</button>
                <span className={styles.pageNumbers}>
                  <button className={styles.pageNumberActive}>1</button>
                  <button className={styles.pageNumber}>2</button>
                  <button className={styles.pageNumber}>3</button>
                  <span className={styles.dots}>...</span>
                  <button className={styles.pageNumber}>10</button>
                </span>
                <button className={styles.pageBtn}>Next →</button>
              </div>
            </div>

            {/* Sidebar */}
            <div className={styles.sidebar}>
              {/* Search */}
              <div className={styles.widget}>
                <h3>Search</h3>
                <div className={styles.searchBox}>
                  <input type="text" placeholder="Search articles..." />
                  <button>🔍</button>
                </div>
              </div>

              {/* Popular Posts */}
              <div className={styles.widget}>
                <h3>Popular Posts</h3>
                <ul className={styles.popularList}>
                  <li>
                    <Link href="/blog/1">Understanding Your Blood Test Results</Link>
                    <span className={styles.popularViews}>2.3k views</span>
                  </li>
                  <li>
                    <Link href="/blog/2">10 Signs You Should See a Cardiologist</Link>
                    <span className={styles.popularViews}>1.8k views</span>
                  </li>
                  <li>
                    <Link href="/blog/3">Mental Health Awareness</Link>
                    <span className={styles.popularViews}>1.5k views</span>
                  </li>
                </ul>
              </div>

              {/* Categories */}
              <div className={styles.widget}>
                <h3>Categories</h3>
                <ul className={styles.categoryList}>
                  {categories.filter(c => c !== 'All').map(category => (
                    <li key={category}>
                      <Link href={`/blog?category=${category}`}>
                        {category} <span>({Math.floor(Math.random() * 20) + 5})</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter */}
              <div className={`${styles.widget} ${styles.newsletter}`}>
                <h3>Subscribe to Our Newsletter</h3>
                <p>Get the latest health tips delivered to your inbox</p>
                <form className={styles.newsletterForm}>
                  <input type="email" placeholder="Your email address" />
                  <button type="submit">Subscribe</button>
                </form>
              </div>

              {/* Tags */}
              <div className={styles.widget}>
                <h3>Popular Tags</h3>
                <div className={styles.tags}>
                  <span className={styles.tag}>#HeartHealth</span>
                  <span className={styles.tag}>#Wellness</span>
                  <span className={styles.tag}>#Nutrition</span>
                  <span className={styles.tag}>#MentalHealth</span>
                  <span className={styles.tag}>#Prevention</span>
                  <span className={styles.tag}>#Exercise</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}