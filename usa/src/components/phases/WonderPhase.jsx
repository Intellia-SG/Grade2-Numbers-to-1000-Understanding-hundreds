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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 12 }}>
          <span style={{ fontSize: 36 }}>🍢</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', color: '#ffc107', textShadow: '0 2px 10px rgba(0,0,0,0.4)' }}>
            The Hawker Uncle's Fishballs
          </h2>
          <span style={{ fontSize: 36 }}>🍢</span>
        </div>

        <p style={{ fontSize: 'clamp(1.25rem,2.6vw,1.65rem)', color: '#ffffff', lineHeight: 1.65, marginBottom: 20, fontWeight: 600 }}>
          A hawker uncle has <strong style={{ color: '#ffc107', fontWeight: 900 }}>one hundred fishballs</strong> on each tray.
          He has <strong style={{ color: '#ffc107', fontWeight: 900 }}>three full trays</strong>.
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
          <p className="wonder-hint-text" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--gold-light)' }}>
            👆 Click each tray to reveal how many fishballs are inside!
          </p>
        )}

        {allRevealed && !showAnswer && (
          <div style={{ marginTop: 20 }}>
            <div className="wonder-equation">
              <span style={{ background: '#E8F0FE', borderRadius: 10, padding: '6px 16px', color: 'var(--blue-deep)' }}>100</span>
              <span>+</span>
              <span style={{ background: '#E8F0FE', borderRadius: 10, padding: '6px 16px', color: 'var(--blue-deep)' }}>100</span>
              <span>+</span>
              <span style={{ background: '#E8F0FE', borderRadius: 10, padding: '6px 16px', color: 'var(--blue-deep)' }}>100</span>
              <span>=</span>
              <span style={{ background: '#FFF3E0', borderRadius: 10, padding: '6px 16px', color: 'var(--orange-deep)', fontWeight: 900 }}>???</span>
            </div>
            <p style={{ fontSize: '1.25rem', color: '#ffffff', fontWeight: 700, margin: '12px 0 20px' }}>
              Can you work it out? Three lots of 100 is...
            </p>
            <button className="btn btn-orange wonder-reveal-btn" onClick={handleRevealAnswer} style={{ fontSize: '1.3rem', padding: '16px 36px' }}>
              🎉 Reveal the Answer!
            </button>
          </div>
        )}

        {showAnswer && (
          <div style={{ marginTop: 20 }}>
            <div className="wonder-answer-reveal" style={{ fontSize: '2.2rem' }}>
              🍢 300 Fishballs! 🍢
            </div>
            <p style={{ marginTop: 16, fontSize: '1.3rem', color: '#ffffff', lineHeight: 1.6, fontWeight: 600 }}>
              <strong style={{ color: '#ffc107', fontWeight: 900 }}>3 hundreds = 300!</strong> That's the power of hundreds.
              We can count big numbers quickly when we group in hundreds.
            </p>
          </div>
        )}
      </div>

      {/* Base-10 blocks visual */}
      <div className="card card-wide" style={{ padding: '24px', background: 'linear-gradient(135deg, #E8F0FE, #D0E4FF)' }}>
        <p style={{ textAlign: 'center', fontWeight: 800, color: 'var(--blue-deep)', marginBottom: 14, fontSize: '1.2rem' }}>
          Each blue flat = 100 fishballs
        </p>
        <div style={{ display: 'flex', gap: 18, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
          {TRAYS.map((_, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <HundredFlat size={64} label={true} animated={revealed[i]} />
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--blue-primary)' }}>
                {revealed[i] ? '100' : '???'}
              </span>
            </div>
          ))}
          {showAnswer && (
            <>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--blue-deep)' }}>=</span>
              <div style={{
                background: 'var(--blue-primary)', color: 'white',
                borderRadius: 14, padding: '12px 24px',
                fontFamily: 'var(--font-display)', fontSize: 36,
                boxShadow: '0 4px 14px rgba(74,144,217,0.4)',
                animation: 'bounceIn 0.5s ease'
              }}>
                300
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mascot + prompt */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, alignSelf: 'flex-start' }}>
        <Mascot mood={showAnswer ? 'celebrating' : 'curious'} size={76} />
        <div className="mascot-bubble" style={{ fontSize: '1.15rem', padding: '14px 20px', maxWidth: '300px' }}>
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
