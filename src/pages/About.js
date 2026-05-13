import React from 'react';
import { Link } from 'react-router-dom';
import './Pages.css';

function About() {
  const stats = [
    { number: '60+', label: 'Years of Glamour' },
    { number: '∞', label: 'Careers Inspired' },
    { number: '100%', label: 'Fabulous Always' },
  ];

  const facts = [
    { icon: '🎀', text: 'Born on March 9, 1959, Barbie changed the world of play forever.' },
    { icon: '👩‍🚀', text: 'Barbie has had over 200 careers — from astronaut to president.' },
    { icon: '🌍', text: 'Sold in more than 150 countries around the globe.' },
    { icon: '💡', text: 'Created to inspire limitless imagination in every child.' },
  ];

  return (
    <div className="page page-about">
      {/* Header */}
      <section className="page-header">
        <div className="page-badge">💎 Our Story 💎</div>
        <h1 className="page-title">About <span className="highlight">Barbie</span></h1>
        <p className="page-sub">
          More than a doll — an icon, an inspiration, a revolution in pink.
        </p>
      </section>

      {/* Stats */}
      <section className="stats-section">
        {stats.map((s, i) => (
          <div className="stat-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
            <span className="stat-number">{s.number}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* Story block */}
      <section className="story-section">
        <div className="story-image-block">
          <div className="story-emoji-art">
            <span>👗</span><span>💄</span>
            <span>👠</span><span>💎</span>
          </div>
        </div>
        <div className="story-text">
          <h2>She Can Be Anything</h2>
          <p>
            Since 1959, Barbie has shattered stereotypes and proven that girls can dream
            without limits. From her iconic pink Dreamhouse to the runway, the lab, and
            the Oval Office — she's done it all, in heels, with a smile.
          </p>
          <p>
            Barbie World is a celebration of that spirit: boldness, creativity,
            self-expression, and the pure joy of imagining a life that sparkles.
          </p>
          <Link to="/contact" className="btn btn-primary">Join Our World 💖</Link>
        </div>
      </section>

      {/* Facts */}
      <section className="facts-section">
        <h2 className="section-title">Fun Facts ✨</h2>
        <div className="facts-grid">
          {facts.map((f, i) => (
            <div className="fact-item" key={i} style={{ animationDelay: `${i * 0.12}s` }}>
              <span className="fact-icon">{f.icon}</span>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
