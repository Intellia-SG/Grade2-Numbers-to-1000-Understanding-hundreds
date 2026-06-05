// src/components/phases/WonderPhase.jsx
import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot.jsx';
import { HundredFlat } from '../shared/Base10Block.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import { wonderNarration } from '../../utils/narration.js';

const TRAYS = [
  { id: 1, label: '100', color: '#4A90D9' },
  { id: 2, label: '100', color: '#4A90D9' },
  { id: 3, label: '100', color: '#4A90D9' },
];

export default function WonderPhase({ audioEnabled, onComplete }) {
  const [revealed, setRevealed] = useState([false, false, false]);
  const [showAnswer, setShowAnswer] = useState(false);
  const [step, setStep] = useState(0); // 0=hook, 1=guessing, 2=revealed

  useEffect(() => {
    if (audioEnabled) narrate(wonderNarration());
    return () => stopNarration();
  }, [audioEnabled]);

  const allRevealed = revealed.every(Boolean);

  function revealTray(i) {
    setRevealed(prev => { const n = [...prev]; n[i] = true; return n; });
  }

  function handleRevealAnswer() {
    setShowAnswer(true);
    setStep(2);
  }

  return (
    <div className="wonder-phase">
      {/* Hook card */}
      <div className="wonder-hook-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 8 }}>
          <span style={{ fontSize: 28 }}>🍢</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(16px,3vw,22px)', color: '#C0392B' }}>
            The Hawker Uncle's Fishballs
          </h2>
          <span style={{ fontSize: 28 }}>🍢</span>
        </div>

        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
          A hawker uncle has <strong style={{ color: '#C0392B' }}>one hundred fishballs</strong> on each tray.
          He has <strong style={{ color: '#C0392B' }}>three full trays</strong>.
          How many fishballs is that?
        </p>

        {/* Tray reveal grid */}
        <div className="wonder-emoji-row">
          {TRAYS.map((tray, i) => (
            <div
              key={tray.id}
              className={`wonder-tray ${revealed[i] ? 'revealed' : ''}`}
              onClick={() => !revealed[i] && revealTray(i)}
              title={revealed[i] ? '' : 'Click to reveal!'}
            >
              <div
                className="tray-cover"
                style={{
                  background: revealed[i]
                    ? 'linear-gradient(135deg, #4A90D9, #2E6DB4)'
                    : 'linear-gradient(135deg, #B0BEC5, #90A4AE)',
                  transform: revealed[i] ? 'rotateY(0deg)' : 'none',
                  transition: 'all 0.4s ease',
                }}
              >
                {revealed[i] ? '🍢' : '?'}
              </div>
              {revealed[i] && (
                <div className="tray-number">100</div>
              )}
            </div>
          ))}
        </div>

        {!revealed.every(Boolean) && (
          <p className="wonder-hint-text">
            👆 Click each tray to reveal how many fishballs are inside!
          </p>
        )}

        {allRevealed && !showAnswer && (
          <div style={{ marginTop: 16 }}>
            <div className="wonder-equation">
              <span style={{ background: '#E8F0FE', borderRadius: 8, padding: '4px 12px', color: 'var(--blue-deep)' }}>100</span>
              <span>+</span>
              <span style={{ background: '#E8F0FE', borderRadius: 8, padding: '4px 12px', color: 'var(--blue-deep)' }}>100</span>
              <span>+</span>
              <span style={{ background: '#E8F0FE', borderRadius: 8, padding: '4px 12px', color: 'var(--blue-deep)' }}>100</span>
              <span>=</span>
              <span style={{ background: '#FFF3E0', borderRadius: 8, padding: '4px 12px', color: 'var(--orange-deep)', fontWeight: 900 }}>???</span>
            </div>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', margin: '8px 0 16px' }}>
              Can you work it out? Three lots of 100 is...
            </p>
            <button className="btn btn-orange wonder-reveal-btn" onClick={handleRevealAnswer}>
              🎉 Reveal the Answer!
            </button>
          </div>
        )}

        {showAnswer && (
          <div style={{ marginTop: 16 }}>
            <div className="wonder-answer-reveal">
              🍢 300 Fishballs! 🍢
            </div>
            <p style={{ marginTop: 12, fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              <strong>3 hundreds = 300!</strong> That's the power of hundreds.
              We can count big numbers quickly when we group in hundreds.
            </p>
          </div>
        )}
      </div>

      {/* Base-10 blocks visual */}
      <div className="card card-wide" style={{ padding: '20px', background: 'linear-gradient(135deg, #E8F0FE, #D0E4FF)' }}>
        <p style={{ textAlign: 'center', fontWeight: 700, color: 'var(--blue-deep)', marginBottom: 12, fontSize: 14 }}>
          Each blue flat = 100 fishballs
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
          {TRAYS.map((_, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <HundredFlat size={56} label={true} animated={revealed[i]} />
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue-primary)' }}>
                {revealed[i] ? '100' : '???'}
              </span>
            </div>
          ))}
          {showAnswer && (
            <>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--blue-deep)' }}>=</span>
              <div style={{
                background: 'var(--blue-primary)', color: 'white',
                borderRadius: 12, padding: '10px 20px',
                fontFamily: 'var(--font-display)', fontSize: 32,
                boxShadow: '0 4px 12px rgba(74,144,217,0.4)',
                animation: 'bounceIn 0.5s ease'
              }}>
                300
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mascot + prompt */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, alignSelf: 'flex-start' }}>
        <Mascot mood={showAnswer ? 'celebrating' : 'curious'} size={72} />
        <div className="mascot-bubble">
          {!allRevealed
            ? "Click each tray to see what's inside! 👀"
            : !showAnswer
            ? "Can you guess the total before I reveal it? 🤔"
            : "Amazing! 3 × 100 = 300. Let's learn more about hundreds! 🎉"
          }
        </div>
      </div>

      {showAnswer && (
        <button className="btn btn-primary btn-lg" onClick={onComplete} style={{ alignSelf: 'center' }}>
          📖 Let's Learn the Story! →
        </button>
      )}
    </div>
  );
}
