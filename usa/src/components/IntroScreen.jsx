// src/components/IntroScreen.jsx
import React from 'react';

const PHASE_CARDS = [
  { key: 'wonder',   icon: '🤔', title: 'Wonder',   desc: 'A math mystery!' },
  { key: 'story',    icon: '📖', title: 'Story',    desc: 'The market count' },
  { key: 'simulate', icon: '🧪', title: 'Simulate', desc: '3 Station Sandbox' },
  { key: 'play',     icon: '🎮', title: 'Practice', desc: '100 challenges' },
  { key: 'reflect',  icon: '📓', title: 'Reflect',  desc: 'Quiz & review' },
];

export default function IntroScreen({ onStart, onResume, hasSession }) {
  return (
    <div className="home-screen-container">

      {/* Top Pill Badge */}
      <div className="home-top-badge">
        ✨ Grade 2 Math
      </div>

      {/* Main Titles */}
      <h1 className="home-hero-title">
        Numbers to 1000
      </h1>
      <div className="home-hero-subtitle">
        Understanding Hundreds, Tens & Ones!
      </div>

      {/* Hero Description Box */}
      <div className="home-hero-box">
        Let's master counting, place value, comparing, and ordering numbers up to 1000! 🌌
      </div>

      {/* 5 Phase Cards Row */}
      <div className="home-phase-cards">
        {PHASE_CARDS.map(card => (
          <div key={card.key} className="home-phase-card">
            <div className="home-phase-icon">{card.icon}</div>
            <div className="home-phase-title">{card.title}</div>
            <div className="home-phase-desc">{card.desc}</div>
          </div>
        ))}
      </div>

      {/* Resume banner if active session */}
      {hasSession && (
        <div className="intro-resume-banner" style={{ marginBottom: 20 }}>
          <span style={{ fontSize: 26 }}>🔄</span>
          <p>You have a saved session! Resume from where you left off?</p>
          <button className="btn btn-success btn-sm" onClick={onResume}>Resume</button>
        </div>
      )}

      {/* Primary CTA Button */}
      <button className="home-journey-btn" onClick={onStart}>
        🚀 Begin Your Journey!
      </button>

      {/* Bottom Feature Badges */}
      <div className="home-bottom-badges">
        <div className="home-badge-pill">🎯 100 Questions</div>
        <div className="home-badge-pill">🔢 Numbers to 1000</div>
        <div className="home-badge-pill">🏆 Badges & XP</div>
      </div>

    </div>
  );
}
