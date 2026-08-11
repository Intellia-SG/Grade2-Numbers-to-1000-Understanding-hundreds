// src/components/phases/StoryPhase.jsx
import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import { STORY_NARRATIONS } from '../../utils/narration.js';

// ─── Story Panel Image Visual ──────────────────────────────────────
function StoryImage({ src, alt, caption }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      minHeight: 260,
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
    }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          display: 'block',
          borderRadius: 16,
        }}
        onError={(e) => {
          // Fallback: show a placeholder if image not found
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'flex';
        }}
      />
      {/* Fallback placeholder */}
      <div style={{
        display: 'none',
        width: '100%',
        height: '100%',
        minHeight: 260,
        background: 'linear-gradient(135deg, var(--blue-light), var(--purple-light, #ede9fe))',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 8,
        color: 'var(--text-muted)',
        fontSize: 13,
        fontWeight: 600,
        border: '2px dashed var(--blue-primary)',
      }}>
        <span style={{ fontSize: 36 }}>🖼️</span>
        <span>{alt}</span>
        <span style={{ fontSize: 11, opacity: 0.7 }}>Place image at public/images/{src.split('/').pop()}</span>
      </div>
      {/* Caption overlay */}
      {caption && (
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.65))',
          padding: '24px 14px 10px',
          borderRadius: '0 0 16px 16px',
          color: '#fff',
          fontFamily: 'var(--font-display)',
          fontSize: 13,
          fontWeight: 700,
          textAlign: 'center',
          textShadow: '0 1px 4px rgba(0,0,0,0.5)',
        }}>
          {caption}
        </div>
      )}
    </div>
  );
}

// ─── Story Panels Data ────────────────────────────────────────────
const PANELS = [
  {
    id: 1,
    visual: () => (
      <StoryImage
        src="/images/story-panel-1.jpg"
        alt="Wei Ming at the market with 100 eggs tray"
        caption="Wei Ming & his grandmother at the market 🧺"
      />
    ),
    content: (
      <>
        <p className="story-panel-text">
          <strong>Wei Ming</strong> goes to the wet market with his grandmother every Saturday.
          Today they are counting eggs for a big order!
        </p>
      </>
    ),
    mascotMood: 'curious',
    mascotBubble: "What's inside all these trays? Let's find out! 👀",
  },
  {
    id: 2,
    visual: () => (
      <StoryImage
        src="/images/story-panel-2.jpg"
        alt="Understanding 100 — place value board showing 1, 0, 0"
        caption="1 Hundred = 100 eggs 🥚"
      />
    ),
    content: (
      <>
        <p className="story-panel-text">
          One full tray has <strong>one hundred eggs</strong>.<br />
          That is <strong>ONE HUNDRED</strong>. We write it as <strong>100</strong>.
        </p>
        <p className="story-panel-text" style={{ marginTop: 10 }}>
          It has the digit <strong>1</strong> in the <strong>hundreds</strong> place,
          and zeros in the tens and ones places.
        </p>
      </>
    ),
    mascotMood: 'happy',
    mascotBubble: "1 in the hundreds place means 1 group of 100! 🥚",
  },
  {
    id: 3,
    visual: () => (
      <StoryImage
        src="/images/story-panel-3.jpg"
        alt="Counting in Hundreds — 100 to 1000 egg trays"
        caption="Counting by hundreds: 100, 200, 300… all the way to 1000! 🎉"
      />
    ),
    content: (
      <>
        <p className="story-panel-text">
          Two trays have <strong>two hundred</strong> eggs. Three trays have <strong>three hundred</strong> eggs.
        </p>
        <p className="story-panel-text" style={{ marginTop: 10 }}>
          We are counting in hundreds: one hundred, two hundred, three hundred...
          all the way to <strong>one thousand!</strong>
        </p>
      </>
    ),
    mascotMood: 'happy',
    mascotBubble: "10 hundreds = 1000. Wow, that's a LOT of eggs! 🎉",
  },
  {
    id: 4,
    visual: () => (
      <StoryImage
        src="/images/story-panel-4.jpg"
        alt="235 shown with 2 hundreds, 3 tens and 5 ones blocks"
        caption="2 Hundreds + 3 Tens + 5 Ones = 235 🧱"
      />
    ),
    content: (
      <>
        <p className="story-panel-text">
          <strong>Wei Ming</strong> finds <strong>two full trays</strong>, <strong>three rows of ten</strong>,
          and <strong>five single eggs</strong>.
        </p>
        <p className="story-panel-text" style={{ marginTop: 10 }}>
          That gives us <strong>two hundred and thirty-five</strong> eggs altogether!
        </p>
      </>
    ),
    mascotMood: 'thinking',
    mascotBubble: "Look at the blocks: 2 flats + 3 rods + 5 cubes = 235! 🧱",
  },
  {
    id: 5,
    visual: () => (
      <StoryImage
        src="/images/story-panel-5.jpg"
        alt="Let's Build Numbers — 200 + 30 + 5 = 235 expanded form"
        caption="200 + 30 + 5 = 235 — Expanded Form! 🌟"
      />
    ),
    content: (
      <>
        <p className="story-panel-text">
          Two hundred and thirty-five is written as <strong>235</strong>.
        </p>
        <p className="story-panel-text" style={{ marginTop: 8 }}>
          In expanded form: <strong>200 + 30 + 5 = 235</strong>.
        </p>
        <p className="story-panel-text" style={{ marginTop: 8 }}>
          Now <strong>YOU</strong> can build any number up to one thousand!
        </p>
      </>
    ),
    mascotMood: 'celebrating',
    mascotBubble: "You understand hundreds now! Time to practise! 🌟",
  },
];

export default function StoryPhase({ audioEnabled, onComplete }) {
  const [panelIdx, setPanelIdx] = useState(0);
  const panel = PANELS[panelIdx];

  useEffect(() => {
    if (audioEnabled) {
      narrate(STORY_NARRATIONS[panelIdx]());
    }
    return () => stopNarration();
  }, [panelIdx, audioEnabled]);

  function goNext() {
    if (panelIdx < PANELS.length - 1) setPanelIdx(panelIdx + 1);
    else onComplete();
  }

  function goPrev() {
    if (panelIdx > 0) setPanelIdx(panelIdx - 1);
  }

  return (
    <div className="story-phase">
      <div className="story-panel">
        {/* Visual panel */}
        <div className="story-panel-visual">
          {panel.visual()}
        </div>

        {/* Text panel */}
        <div className="story-panel-content">
          <div className="story-panel-number">Panel {panel.id} of {PANELS.length}</div>
          {panel.content}

          {/* Mascot */}
          <div style={{ marginTop: 16, display: 'flex', alignItems: 'flex-end', gap: 10 }}>
            <Mascot mood={panel.mascotMood} size={56} />
            <div className="mascot-bubble" style={{ fontSize: 13 }}>{panel.mascotBubble}</div>
          </div>
        </div>

        {/* Navigation */}
        <div className="story-nav">
          <button
            className="btn btn-ghost btn-sm"
            onClick={goPrev}
            disabled={panelIdx === 0}
          >← Back</button>

          <div className="story-dots">
            {PANELS.map((_, i) => (
              <div
                key={i}
                className={`story-dot ${i === panelIdx ? 'active' : i < panelIdx ? 'complete' : ''}`}
                onClick={() => setPanelIdx(i)}
              />
            ))}
          </div>

          <button className="btn btn-primary btn-sm" onClick={goNext}>
            {panelIdx < PANELS.length - 1 ? 'Next →' : '🧱 Go Simulate! →'}
          </button>
        </div>
      </div>
    </div>
  );
}
