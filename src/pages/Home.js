import React from 'react';
import { Link } from 'react-router-dom';
import './Pages.css';

function Home() {
  const cards = [
    { icon: '💅', title: 'Glamour', desc: 'Life is too short for boring outfits and dull moments.' },
    { icon: '👑', title: 'Confidence', desc: 'You can be anything. Dream big, sparkle more.' },
    { icon: '🌸', title: 'Kindness', desc: 'Spread love and glitter wherever you go.' },
  ];

  return (
    <div className="page page-home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">✨ Welcome to ✨</div>
        <h1 className="hero-title">
          <span className="title-barbie">Barbie</span>
          <br />
          <span className="title-world">World</span>
        </h1>
        <p className="hero-sub">
          Come on, Barbie, let's go party! 🎀
          <br />
          A place where everything is pink, fabulous, and full of sparkle.
        </p>
        <div className="hero-cta-row">
          <Link to="/about" className="btn btn-primary">Discover More 💎</Link>
          <Link to="/contact" className="btn btn-secondary">Say Hello 💌</Link>
        </div>

        {/* Floating elements */}
        <div className="float-el float-1">🌸</div>
        <div className="float-el float-2">💖</div>
        <div className="float-el float-3">⭐</div>
        <div className="float-el float-4">🎀</div>
        <div className="float-el float-5">💅</div>
      </section>

      {/* Cards */}
      <section className="cards-section">
        <h2 className="section-title">The Barbie Values 💖</h2>
        <div className="cards-grid">
          {cards.map((card, i) => (
            <div className="card" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="card-icon">{card.icon}</div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-desc">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="banner">
        <p className="banner-text">
          🌟 &nbsp; You are capable of amazing things &nbsp; 🌟 &nbsp;
          Barbie believes in you &nbsp; 💕 &nbsp; Go be brilliant &nbsp; 🌟
        </p>
      </section>
    </div>
  );
}

export default Home;
