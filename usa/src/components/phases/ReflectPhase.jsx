// src/components/phases/ReflectPhase.jsx — REDESIGNED
import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot.jsx';
import PlaceValueChart from '../shared/PlaceValueChart.jsx';
import { HundredFlat, TenRod, OneCube } from '../shared/Base10Block.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import { reflectQuestionNarration } from '../../utils/narration.js';
import { getBadgeById } from '../../utils/badgeEngine.js';
import { calcStars, getWorldName, getWorldEmoji } from '../../utils/scoring.js';

const REFLECT_PROMPTS = [
  {
    id: 'concept',
    question: 'What does the hundreds digit in a number tell us?',
    subtext: 'Think about the egg trays from the story. Can you explain it?',
    placeholder: 'e.g. The hundreds digit tells us how many groups of 100 there are...',
    example: 'In 345, the digit 3 is in the hundreds place. It means 3 × 100 = 300.',
    icon: '💡',
  },
  {
    id: 'apply',
    question: 'Can you write three numbers that have 7 in the hundreds place?',
    subtext: 'Remember: the hundreds digit must be 7. The tens and ones can be anything!',
    placeholder: 'e.g. 700, 742, 789...',
    example: '700, 715, 763, 799 — any number from 700 to 799 has 7 hundreds!',
    icon: '✍️',
  },
  {
    id: 'compare',
    question: 'How do you compare two 3-digit numbers? What do you look at first?',
    subtext: 'Think about what we learned in the number line station.',
    placeholder: 'e.g. I look at the hundreds digit first. If they are the same, I look at tens...',
    example: 'Compare hundreds first. If equal, compare tens. If still equal, compare ones.',
    icon: '⚖️',
  },
];

const LEARNINGS = [
  { icon: '🔢', text: 'Numbers from 100 to 1000 have a hundreds, tens and ones digit' },
  { icon: '💯', text: 'The hundreds digit tells us how many groups of 100' },
  { icon: '⚖️', text: 'We compare 3-digit numbers starting from the hundreds place' },
  { icon: '➕', text: 'Expanded form breaks a number into its place value parts' },
  { icon: '🔢', text: 'We count in hundreds: 100, 200, 300… up to 1000' },
];

export default function ReflectPhase({ audioEnabled, onComplete, gameState }) {
  const [promptIdx, setPromptIdx] = useState(0);
  const [answers, setAnswers] = useState(['', '', '']);
  const [submitted, setSubmitted] = useState([false, false, false]);
  const [allDone, setAllDone] = useState(false);

  useEffect(() => {
    if (audioEnabled) narrate(reflectQuestionNarration());
    return () => stopNarration();
  }, [audioEnabled]);

  function submitAnswer() {
    const newSubmitted = [...submitted];
    newSubmitted[promptIdx] = true;
    setSubmitted(newSubmitted);
    if (promptIdx < REFLECT_PROMPTS.length - 1) {
      setPromptIdx(promptIdx + 1);
    } else {
      setAllDone(true);
    }
  }

  const totalStars = (gameState.worldScores || []).reduce((s, ws) => s + calcStars(ws || 0), 0);
  const totalXP    = gameState.totalXP || 0;
  const earnedBadges = (gameState.badges || []).map(id => getBadgeById(id)).filter(Boolean);
  const maxStreak  = gameState.maxStreak || 0;

  // ── Completion screen ────────────────────────────────────────────
  if (allDone) {
    return (
      <div className="reflect-phase">
        <div className="reflect-complete-wrap">
          {/* Hero */}
          <div className="reflect-complete-hero">
            <div className="reflect-complete-trophy">🏆</div>
            <h2 className="reflect-complete-title">Amazing Work!</h2>
            <p className="reflect-complete-sub">
              You've completed the <span style={{ color: 'var(--gold)', fontWeight: 800 }}>Numbers to 1000</span> lesson!<br />
              You can now read, write, and compare numbers up to one thousand.
            </p>
          </div>

          {/* Stats grid */}
          <div className="reflect-stats-grid">
            <div className="reflect-stat-card" style={{ '--stat-accent': 'var(--gold)' }}>
              <div className="reflect-stat-icon">⚡</div>
              <div className="reflect-stat-value">{totalXP}</div>
              <div className="reflect-stat-label">Total XP</div>
            </div>
            <div className="reflect-stat-card" style={{ '--stat-accent': '#ff7043' }}>
              <div className="reflect-stat-icon">🔥</div>
              <div className="reflect-stat-value">{maxStreak}</div>
              <div className="reflect-stat-label">Best Streak</div>
            </div>
            <div className="reflect-stat-card" style={{ '--stat-accent': 'var(--blue-primary)' }}>
              <div className="reflect-stat-icon">⭐</div>
              <div className="reflect-stat-value">{totalStars}</div>
              <div className="reflect-stat-label">Stars Earned</div>
            </div>
            <div className="reflect-stat-card" style={{ '--stat-accent': '#ab47bc' }}>
              <div className="reflect-stat-icon">🏅</div>
              <div className="reflect-stat-value">{earnedBadges.length}</div>
              <div className="reflect-stat-label">Badges</div>
            </div>
          </div>

          {/* Badges */}
          {earnedBadges.length > 0 && (
            <div className="reflect-badges-block">
              <div className="reflect-badges-title">🏅 Badges Earned</div>
              <div className="reflect-badges-row">
                {earnedBadges.map(b => (
                  <div key={b.id} className="reflect-badge-chip">{b.label}</div>
                ))}
              </div>
            </div>
          )}

          {/* What you learned */}
          <div className="reflect-learned-block">
            <div className="reflect-learned-title">📚 What You Learned</div>
            <div className="reflect-learned-list">
              {LEARNINGS.map((item, i) => (
                <div key={i} className="reflect-learned-item">
                  <span className="reflect-learned-icon">{item.icon}</span>
                  <span className="reflect-learned-text">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <button className="btn btn-success btn-lg" onClick={onComplete}
            style={{ alignSelf: 'center', width: '100%', maxWidth: 320 }}>
            🎓 Complete Lesson!
          </button>
        </div>
      </div>
    );
  }

  const prompt = REFLECT_PROMPTS[promptIdx];
  const charCount = answers[promptIdx].trim().length;

  return (
    <div className="reflect-phase">
      {/* Progress bar */}
      <div className="reflect-progress-bar-wrap">
        {REFLECT_PROMPTS.map((_, i) => (
          <div key={i} className={`reflect-progress-seg ${i < promptIdx ? 'done' : i === promptIdx ? 'active' : ''}`} />
        ))}
      </div>

      {/* Question card */}
      <div className="reflect-question-card">
        <div className="reflect-question-header">
          <div className="reflect-question-badge">
            <span>{prompt.icon}</span>
            <span>Question {promptIdx + 1} of {REFLECT_PROMPTS.length}</span>
          </div>
          <div className="reflect-question-mascot-row">
            <Mascot mood="thinking" size={56} />
            <div>
              <h3 className="reflect-question-text">{prompt.question}</h3>
              <p className="reflect-question-sub">{prompt.subtext}</p>
            </div>
          </div>
        </div>

        {/* Visual aid for Q1 */}
        {promptIdx === 0 && (
          <div className="reflect-visual-aid">
            <div className="reflect-visual-aid-label">Block Reference</div>
            <div className="reflect-visual-aid-blocks">
              <div className="reflect-block-item">
                <HundredFlat size={48} />
                <div className="reflect-block-val" style={{ color: '#5c7cfa' }}>= 100</div>
              </div>
              <div className="reflect-block-item">
                <TenRod size={11} />
                <div className="reflect-block-val" style={{ color: '#ff8a50' }}>= 10</div>
              </div>
              <div className="reflect-block-item">
                <OneCube size={15} />
                <div className="reflect-block-val" style={{ color: '#4caf50' }}>= 1</div>
              </div>
              <div className="reflect-block-divider" />
              <div className="reflect-block-item">
                <PlaceValueChart hundreds={3} tens={4} ones={5} />
                <div className="reflect-block-val" style={{ color: 'var(--gold)', fontSize: 14 }}>= 345</div>
              </div>
            </div>
          </div>
        )}

        {/* Answer area */}
        <div className="reflect-answer-area">
          <div className="reflect-answer-label">✏️ Your Answer</div>
          <textarea
            className="reflect-textarea"
            placeholder={prompt.placeholder}
            value={answers[promptIdx]}
            onChange={e => {
              const a = [...answers];
              a[promptIdx] = e.target.value;
              setAnswers(a);
            }}
          />
          <div className="reflect-char-count" style={{ color: charCount >= 3 ? 'var(--green-light)' : 'var(--text-muted)' }}>
            {charCount < 3 ? `${3 - charCount} more characters to unlock` : '✓ Ready to submit!'}
          </div>
        </div>

        {/* Model answer */}
        <div className="reflect-model-answer">
          <div className="reflect-model-label">💡 Model Answer</div>
          <div className="reflect-model-text">{prompt.example}</div>
        </div>
      </div>

      {/* Next button */}
      <button
        className="btn btn-primary btn-lg"
        style={{ width: '100%', maxWidth: 340, alignSelf: 'center' }}
        onClick={submitAnswer}
        disabled={charCount < 3}
      >
        {promptIdx < REFLECT_PROMPTS.length - 1 ? 'Next Question →' : '🎉 Complete Reflection!'}
      </button>
    </div>
  );
}
