// src/app/blog/[slug]/page.jsx
'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import styles from './blog-post.module.css';

export default function BlogPostPage() {
  const params = useParams();
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  // Mock data - in real app, fetch based on params.slug
  const post = {
    id: params.slug,
    title: '10 Signs You Should See a Cardiologist',
    excerpt: 'Learn about the warning signs that indicate it\'s time to visit a heart specialist.',
    content: `
      <p>Heart disease is the leading cause of death worldwide, but many people ignore the warning signs. Here are 10 signs that indicate you should schedule an appointment with a cardiologist:</p>
      
      <h2>1. Chest Discomfort</h2>
      <p>If you experience pressure, tightness, or pain in your chest, especially during physical activity, it could be a sign of heart problems. This discomfort may come and go, but any chest pain should be evaluated by a doctor.</p>
      
      <h2>2. Shortness of Breath</h2>
      <p>Difficulty breathing or feeling winded after minimal exertion could indicate heart failure or other cardiac issues. If you find yourself gasping for air after climbing a few stairs, it's time to see a specialist.</p>
      
      <h2>3. Irregular Heartbeat</h2>
      <p>Occasional palpitations are normal, but if you experience frequent irregular heartbeats, fluttering, or a racing heart, you should be evaluated for arrhythmias.</p>
      
      <h2>4. Swelling in Legs or Feet</h2>
      <p>Unexplained swelling (edema) in your lower extremities can be a sign of heart failure, as the heart struggles to pump blood effectively.</p>
      
      <h2>5. High Blood Pressure</h2>
      <p>Consistently high blood pressure puts strain on your heart and arteries. If lifestyle changes don't help, medication and monitoring may be necessary.</p>
      
      <h2>6. Dizziness or Fainting</h2>
      <p>Feeling lightheaded or actually fainting could indicate a drop in blood pressure or irregular heart rhythms that need immediate attention.</p>
      
      <h2>7. Fatigue</h2>
      <p>Extreme tiredness that doesn't improve with rest could be a sign that your heart isn't pumping enough blood to meet your body's needs.</p>
      
      <h2>8. Family History</h2>
      <p>If you have a family history of heart disease, especially in first-degree relatives, you should have regular cardiac check-ups even without symptoms.</p>
      
      <h2>9. Diabetes</h2>
      <p>Diabetes significantly increases your risk of heart disease. If you have diabetes, regular cardiac monitoring is essential.</p>
      
      <h2>10. Snoring or Sleep Apnea</h2>
      <p>Loud snoring or diagnosed sleep apnea can strain your heart and increase your risk of atrial fibrillation and other heart conditions.</p>
      
      <h3>When to Seek Emergency Care</h3>
      <p>If you experience severe chest pain, difficulty breathing, or fainting, call emergency services immediately. Don't wait for an appointment.</p>
      
      <p>Remember, early detection is key to successful treatment. Don't ignore these warning signs – your heart health is too important.</p>
    `,
    author: {
      name: 'Dr. Sarah Johnson',
      image: '/images/doctors/doctor1.jpg',
      title: 'Cardiologist',
      bio: 'Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience. She specializes in preventive cardiology and heart failure management.'
    },
    date: '2024-02-15',
    category: 'Health Tips',
    image: '/images/blog/cardiology.jpg',
    readTime: '5 min read',
    views: 1234,
    likes: 89,
    relatedPosts: [
      {
        id: 2,
        title: 'Understanding Your Blood Test Results',
        image: '/images/blog/blood-test.jpg',
        date: '2024-02-10'
      },
      {
        id: 5,
        title: '5 Superfoods for Heart Health',
        image: '/images/blog/superfoods.jpg',
        date: '2024-02-01'
      },
      {
        id: 9,
        title: 'Recognizing Stroke Symptoms FAST',
        image: '/images/blog/stroke.jpg',
        date: '2024-01-15'
      }
    ]
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      setComments([...comments, {
        id: Date.now(),
        text: comment,
        author: 'Guest User',
        date: new Date().toISOString().split('T')[0],
        likes: 0
      }]);
      setComment('');
    }
  };

  return (
    <div className={styles.blogPostPage}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / <span>{post.title}</span>
        </div>

        <article className={styles.article}>
          {/* Header */}
          <header className={styles.header}>
            <h1>{post.title}</h1>
            <div className={styles.meta}>
              <div className={styles.author}>
                <Image 
                  src={post.author.image}
                  alt={post.author.name}
                  width={50}
                  height={50}
                  className={styles.authorImage}
                />
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{post.author.name}</span>
                  <span className={styles.authorTitle}>{post.author.title}</span>
                </div>
              </div>
              <div className={styles.postMeta}>
                <span className={styles.date}>📅 {post.date}</span>
                <span className={styles.readTime}>⏱️ {post.readTime}</span>
                <span className={styles.views}>👁️ {post.views} views</span>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className={styles.featuredImage}>
            <Image 
              src={post.image}
              alt={post.title}
              width={1200}
              height={600}
              className={styles.image}
            />
            <span className={styles.category}>{post.category}</span>
          </div>

          {/* Content */}
          <div 
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share & Like */}
          <div className={styles.actions}>
            <button className={styles.likeBtn}>
              <span>❤️</span> Like ({post.likes})
            </button>
            <div className={styles.share}>
              <span>Share:</span>
              <button className={styles.shareBtn}>📘</button>
              <button className={styles.shareBtn}>🐦</button>
              <button className={styles.shareBtn}>💼</button>
              <button className={styles.shareBtn}>📧</button>
            </div>
          </div>

          {/* Author Bio */}
          <div className={styles.authorBio}>
            <Image 
              src={post.author.image}
              alt={post.author.name}
              width={100}
              height={100}
              className={styles.bioImage}
            />
            <div className={styles.bioContent}>
              <h3>About {post.author.name}</h3>
              <p>{post.author.bio}</p>
              <Link href={`/doctors/${post.author.name.toLowerCase().replace(/\s+/g, '-')}`}>
                View Profile →
              </Link>
            </div>
          </div>

          {/* Comments Section */}
          <div className={styles.comments}>
            <h2>Comments ({comments.length})</h2>
            
            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className={styles.commentForm}>
              <textarea
                placeholder="Leave a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="4"
                required
              ></textarea>
              <button type="submit">Post Comment</button>
            </form>

            {/* Comments List */}
            <div className={styles.commentsList}>
              {comments.map(c => (
                <div key={c.id} className={styles.comment}>
                  <div className={styles.commentHeader}>
                    <span className={styles.commentAuthor}>{c.author}</span>
                    <span className={styles.commentDate}>{c.date}</span>
                  </div>
                  <p className={styles.commentText}>{c.text}</p>
                  <div className={styles.commentActions}>
                    <button>👍 Like ({c.likes})</button>
                    <button>Reply</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          {/* Author Card */}
          <div className={styles.widget}>
            <h3>About the Author</h3>
            <div className={styles.authorCard}>
              <Image 
                src={post.author.image}
                alt={post.author.name}
                width={80}
                height={80}
                className={styles.cardAuthorImage}
              />
              <h4>{post.author.name}</h4>
              <p>{post.author.title}</p>
              <p className={styles.authorCardBio}>{post.author.bio}</p>
              <Link href={`/doctors/${post.author.name.toLowerCase().replace(/\s+/g, '-')}`}>
                View Full Profile
              </Link>
            </div>
          </div>

          {/* Related Posts */}
          <div className={styles.widget}>
            <h3>Related Articles</h3>
            <ul className={styles.relatedList}>
              {post.relatedPosts.map(related => (
                <li key={related.id}>
                  <Link href={`/blog/${related.id}`}>
                    <div className={styles.relatedItem}>
                      <Image 
                        src={related.image}
                        alt={related.title}
                        width={80}
                        height={60}
                        className={styles.relatedImage}
                      />
                      <div className={styles.relatedInfo}>
                        <h4>{related.title}</h4>
                        <span className={styles.relatedDate}>{related.date}</span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className={`${styles.widget} ${styles.newsletter}`}>
            <h3>Subscribe</h3>
            <p>Get the latest health tips delivered to your inbox</p>
            <form className={styles.sidebarNewsletter}>
              <input type="email" placeholder="Your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>

          {/* Tags */}
          <div className={styles.widget}>
            <h3>Tags</h3>
            <div className={styles.tags}>
              <span className={styles.tag}>#HeartHealth</span>
              <span className={styles.tag}>#Cardiology</span>
              <span className={styles.tag}>#Prevention</span>
              <span className={styles.tag}>#Wellness</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
