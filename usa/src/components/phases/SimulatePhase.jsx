// src/components/phases/SimulatePhase.jsx
import React, { useState, useEffect, useRef } from 'react';
import { HundredFlat, TenRod, OneCube } from '../shared/Base10Block.jsx';
import PlaceValueChart from '../shared/PlaceValueChart.jsx';
import Mascot from '../shared/Mascot.jsx';
import { narrate, stopNarration, SFX } from '../../utils/audio.js';
import {
  simulateStation1Intro,
  simulateStation2Intro,
  simulateStation3Intro,
} from '../../utils/narration.js';

// ─── Station 1: Block Builder ─────────────────────────────────────
const BUILDER_TARGETS = [300, 200, 500, 124, 350, 407, 230, 610, 85, 1000];

function BlockBuilderStation({ onComplete }) {
  const [targetIdx, setTargetIdx] = useState(0);
  const [h, setH] = useState(0);
  const [t, setT] = useState(0);
  const [o, setO] = useState(0);
  const [correct, setCorrect] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const target = BUILDER_TARGETS[targetIdx];
  const current = h * 100 + t * 10 + o;
  const isCorrect = current === target;

  function clamp(v, mn, mx) { return Math.max(mn, Math.min(mx, v)); }

  useEffect(() => {
    if (isCorrect && !correct) {
      setCorrect(true);
      SFX.correct();
    }
  }, [isCorrect]);

  function nextTarget() {
    if (targetIdx < BUILDER_TARGETS.length - 1) {
      setTargetIdx(targetIdx + 1);
      setH(0); setT(0); setO(0);
      setCorrect(false);
      setAttempts(0);
    } else {
      onComplete();
    }
  }

  const th = Math.floor(target / 100);
  const tt = Math.floor((target % 100) / 10);
  const to = target % 10;

  return (
    <div className="block-builder">
      {/* Target */}
      <div className="target-display">
        <div>
          <div className="target-label">Build this number</div>
          <div className="target-number">{target}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
            {targetIdx + 1} / {BUILDER_TARGETS.length}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div className="target-label">Your number</div>
          <div className={`current-number ${isCorrect ? 'correct' : ''}`}>{current}</div>
        </div>
      </div>

      {/* Inline place value chart */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <PlaceValueChart hundreds={h} tens={t} ones={o} animated={isCorrect} />
      </div>

      {/* Block shelf controls */}
      <div className="block-shelf">
        {/* Hundreds */}
        <div className="block-shelf-item">
          <HundredFlat size={50} />
          <div className="block-shelf-controls">
            <button className="btn block-shelf-btn minus-btn" onClick={() => { setH(clamp(h-1,0,9)); SFX.blockSnap(); }} disabled={h === 0}>−</button>
            <div className="block-count-badge">{h}</div>
            <button className="btn block-shelf-btn plus-btn" onClick={() => { setH(clamp(h+1,0,10)); SFX.blockSnap(); }} disabled={h >= 10}>+</button>
          </div>
          <div className="block-shelf-label">Hundred Flats<br />(×100)</div>
        </div>

        {/* Tens */}
        <div className="block-shelf-item">
          <TenRod size={12} />
          <div className="block-shelf-controls">
            <button className="btn block-shelf-btn minus-btn" onClick={() => { setT(clamp(t-1,0,9)); SFX.blockSnap(); }} disabled={t === 0}>−</button>
            <div className="block-count-badge">{t}</div>
            <button className="btn block-shelf-btn plus-btn" onClick={() => { setT(clamp(t+1,0,9)); SFX.blockSnap(); }}>+</button>
          </div>
          <div className="block-shelf-label">Ten Rods<br />(×10)</div>
        </div>

        {/* Ones */}
        <div className="block-shelf-item">
          <OneCube size={16} />
          <div className="block-shelf-controls">
            <button className="btn block-shelf-btn minus-btn" onClick={() => { setO(clamp(o-1,0,9)); SFX.blockSnap(); }} disabled={o === 0}>−</button>
            <div className="block-count-badge">{o}</div>
            <button className="btn block-shelf-btn plus-btn" onClick={() => { setO(clamp(o+1,0,9)); SFX.blockSnap(); }}>+</button>
          </div>
          <div className="block-shelf-label">One Cubes<br />(×1)</div>
        </div>
      </div>

      {/* Feedback */}
      {isCorrect && (
        <div style={{ textAlign: 'center', animation: 'bounceIn 0.4s ease' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--green-light), #C8E6C9)',
            border: '2px solid var(--green-accent)',
            borderRadius: 12, padding: '12px 20px', marginBottom: 12,
            fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--green-deep)'
          }}>
            ✅ {h} hundreds + {t} tens + {o} ones = {target}!
          </div>
          <button className="btn btn-success" onClick={nextTarget}>
            {targetIdx < BUILDER_TARGETS.length - 1 ? 'Next Number →' : '🎉 Complete Station!'}
          </button>
        </div>
      )}

      {current > target && (
        <div style={{ background: 'rgba(239,83,80,0.12)', border: '2px solid var(--coral)', borderRadius: 10, padding: '10px 16px', color: '#ef9a9a', fontWeight: 700, textAlign: 'center' }}>
          Too many blocks! Your number {current} is bigger than {target}. Try removing some.
        </div>
      )}

      {/* Hint */}
      <div style={{ background: 'rgba(92,124,250,0.10)', border: '1px solid rgba(92,124,250,0.30)', borderRadius: 10, padding: '10px 16px', fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>
        💡 Hint: {target} = {th} hundred{th !== 1 ? 's' : ''} + {tt} ten{tt !== 1 ? 's' : ''} + {to} one{to !== 1 ? 's' : ''}
        &nbsp;→ {th}×100 + {tt}×10 + {to}×1
      </div>
    </div>
  );
}

// ─── Station 2: Place Value Chart Practice ────────────────────────
const PV_PROBLEMS = [
  { num: 345, askH: true, askT: true, askO: true },
  { num: 700, askH: true, askT: true, askO: true },
  { num: 203, askH: true, askT: true, askO: true },
  { num: 819, askH: true, askT: true, askO: true },
  { num: 450, askH: true, askT: true, askO: true },
  { num: 1000, askH: true, askT: true, askO: true },
  { num: 502, askH: true, askT: true, askO: true },
  { num: 360, askH: true, askT: true, askO: true },
];

function PlaceValueStation({ onComplete }) {
  const [idx, setIdx] = useState(0);
  const [inputs, setInputs] = useState({ h: '', t: '', o: '' });
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState({ h: null, t: null, o: null });

  const prob = PV_PROBLEMS[idx];
  const ch = Math.floor(prob.num / 100);
  const ct = Math.floor((prob.num % 100) / 10);
  const co = prob.num % 10;

  function check() {
    const r = {
      h: parseInt(inputs.h) === ch,
      t: parseInt(inputs.t) === ct,
      o: parseInt(inputs.o) === co,
    };
    setResults(r);
    setChecked(true);
    if (r.h && r.t && r.o) SFX.correct();
    else SFX.wrong();
  }

  function next() {
    if (idx < PV_PROBLEMS.length - 1) {
      setIdx(idx + 1);
      setInputs({ h: '', t: '', o: '' });
      setChecked(false);
      setResults({ h: null, t: null, o: null });
    } else {
      onComplete();
    }
  }

  const allCorrect = results.h && results.t && results.o;

  return (
    <div className="pv-station">
      {/* Problem number */}
      <div className="pv-problem-display">
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue-primary)', marginBottom: 4 }}>
          Fill in the place value chart
        </div>
        <div className="pv-number-large">{prob.num}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
          Problem {idx + 1} of {PV_PROBLEMS.length}
        </div>
      </div>

      {/* Input row */}
      <div className="pv-input-row">
        <div className="pv-input-col">
          <div className="pv-input-label h">Hundreds</div>
          <input
            type="number" min="0" max="10"
            className={`pv-input-box h ${checked ? (results.h ? 'correct' : 'incorrect') : ''}`}
            value={inputs.h}
            onChange={e => setInputs({ ...inputs, h: e.target.value })}
            disabled={checked && results.h}
            placeholder="?"
          />
          <div className="pv-mode-label">÷ 100</div>
        </div>
        <div className="pv-input-col">
          <div className="pv-input-label t">Tens</div>
          <input
            type="number" min="0" max="9"
            className={`pv-input-box t ${checked ? (results.t ? 'correct' : 'incorrect') : ''}`}
            value={inputs.t}
            onChange={e => setInputs({ ...inputs, t: e.target.value })}
            disabled={checked && results.t}
            placeholder="?"
          />
          <div className="pv-mode-label">÷ 10</div>
        </div>
        <div className="pv-input-col">
          <div className="pv-input-label o">Ones</div>
          <input
            type="number" min="0" max="9"
            className={`pv-input-box o ${checked ? (results.o ? 'correct' : 'incorrect') : ''}`}
            value={inputs.o}
            onChange={e => setInputs({ ...inputs, o: e.target.value })}
            disabled={checked && results.o}
            placeholder="?"
          />
          <div className="pv-mode-label">÷ 1</div>
        </div>
      </div>

      {/* Progress dots */}
      <div className="pv-progress">
        {PV_PROBLEMS.map((_, i) => (
          <div key={i} className={`pv-progress-dot ${i < idx ? 'done' : i === idx ? 'current' : ''}`} />
        ))}
      </div>

      {/* Hint */}
      <div style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center' }}>
        Split <strong>{prob.num}</strong> into hundreds, tens, and ones digits
      </div>

      {/* Buttons */}
      {!checked ? (
        <button
          className="btn btn-primary"
          onClick={check}
          disabled={inputs.h === '' || inputs.t === '' || inputs.o === ''}
        >
          ✅ Check My Answers
        </button>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          {allCorrect ? (
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--green-light)', animation: 'bounceIn 0.4s ease' }}>
              🎉 Perfect! {prob.num} = {ch} hundreds, {ct} tens, {co} ones
            </div>
          ) : (
            <div style={{ fontSize: 14, color: 'var(--coral-deep)', fontWeight: 700 }}>
              The correct answer: H={ch}, T={ct}, O={co}
            </div>
          )}
          <button className="btn btn-success" onClick={next}>
            {idx < PV_PROBLEMS.length - 1 ? 'Next Problem →' : '🎉 Complete Station!'}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Station 3: Number Line & Compare ────────────────────────────
const COMPARE_TASKS = [
  { a: 300, b: 500, correct: '<' },
  { a: 700, b: 400, correct: '>' },
  { a: 250, b: 250, correct: '=' },
  { a: 823, b: 832, correct: '<' },
  { a: 610, b: 601, correct: '>' },
  { a: 999, b: 1000, correct: '<' },
  { a: 405, b: 450, correct: '<' },
  { a: 780, b: 708, correct: '>' },
];

function NumberLineStation({ onComplete }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);

  const task = COMPARE_TASKS[idx];

  function pick(sym) {
    if (checked) return;
    setSelected(sym);
    setChecked(true);
    if (sym === task.correct) SFX.correct();
    else SFX.wrong();
  }

  function next() {
    if (idx < COMPARE_TASKS.length - 1) {
      setIdx(idx + 1);
      setSelected(null);
      setChecked(false);
    } else {
      onComplete();
    }
  }

  const isCorrect = selected === task.correct;

  // Simple number line SVG
  const min = Math.min(task.a, task.b) - 100;
  const max = Math.max(task.a, task.b) + 100;
  const range = max - min;
  const toX = v => 20 + ((v - min) / range) * 260;

  return (
    <div className="nl-station">
      {/* Task prompt */}
      <div className="nl-task-prompt">
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue-primary)', marginBottom: 4 }}>
          Choose the correct symbol  ·  {idx + 1} / {COMPARE_TASKS.length}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <div className="nl-target-num" style={{ background: 'rgba(74,144,217,0.25)', border: '2px solid var(--blue-primary)', borderRadius: 10, padding: '6px 16px', color: '#ffffff', fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, textShadow: '0 2px 8px rgba(74,144,217,0.5)' }}>{task.a}</div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--text-muted)' }}>___</span>
          <div className="nl-target-num" style={{ background: 'rgba(255,138,80,0.25)', border: '2px solid #FF8A50', borderRadius: 10, padding: '6px 16px', color: '#ffffff', fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, textShadow: '0 2px 8px rgba(255,138,80,0.5)' }}>{task.b}</div>
        </div>
      </div>

      {/* Number line */}
      <div className="nl-container">
        <svg width="100%" viewBox="0 0 300 60">
          {/* Line */}
          <line x1="10" y1="30" x2="290" y2="30" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          {/* Ticks */}
          {[min, (min+max)/2, max].map((v,i) => (
            <g key={i}>
              <line x1={toX(v)} y1="24" x2={toX(v)} y2="36" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
              <text x={toX(v)} y="50" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.7)">{Math.round(v)}</text>
            </g>
          ))}
          {/* Markers */}
          <circle cx={toX(task.a)} cy="30" r="8" fill="#4A90D9"/>
          <text x={toX(task.a)} y="34" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">A</text>
          <text x={toX(task.a)} y="22" textAnchor="middle" fontSize="9" fill="#64B5F6" fontWeight="bold">{task.a}</text>
          <circle cx={toX(task.b)} cy="30" r="8" fill="#FF8A50"/>
          <text x={toX(task.b)} y="34" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">B</text>
          <text x={toX(task.b)} y="22" textAnchor="middle" fontSize="9" fill="#FFB74D" fontWeight="bold">{task.b}</text>
        </svg>
      </div>

      {/* Symbol buttons */}
      <div className="comp-symbols">
        {['<', '=', '>'].map(sym => (
          <button
            key={sym}
            className={`comp-symbol-btn ${checked && sym === task.correct ? 'correct-pick' : checked && sym === selected && sym !== task.correct ? 'wrong-pick' : ''}`}
            onClick={() => pick(sym)}
            disabled={checked}
          >
            {sym}
          </button>
        ))}
      </div>

      {/* Feedback */}
      {checked && (
        <div style={{
          background: isCorrect ? 'rgba(76,175,80,0.14)' : 'rgba(239,83,80,0.12)',
          border: `2px solid ${isCorrect ? 'var(--green-accent)' : 'var(--coral)'}`,
          borderRadius: 10, padding: '12px 20px', textAlign: 'center', width: '100%',
          animation: 'bounceIn 0.4s ease'
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: isCorrect ? 'var(--green-light)' : '#ef9a9a', marginBottom: 4 }}>
            {isCorrect ? '✅ Correct!' : `❌ The answer is ${task.correct}`}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            {task.a} {task.correct} {task.b} — compare the hundreds digits first!
          </div>
          <button className="btn btn-success btn-sm" style={{ marginTop: 10 }} onClick={next}>
            {idx < COMPARE_TASKS.length - 1 ? 'Next →' : '🎉 Complete Station!'}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Main SimulatePhase ───────────────────────────────────────────
const STATIONS = [
  { id: 1, label: '🧱 Block Builder',   emoji: '🧱', desc: 'Build numbers with blocks' },
  { id: 2, label: '📊 Place Value',     emoji: '📊', desc: 'Fill in the chart' },
  { id: 3, label: '🔢 Compare',         emoji: '🔢', desc: 'Use <, =, >' },
];

const NARRATIONS = [simulateStation1Intro, simulateStation2Intro, simulateStation3Intro];

export default function SimulatePhase({ audioEnabled, onComplete }) {
  const [activeStation, setActiveStation] = useState(0);
  const [completed, setCompleted] = useState([false, false, false]);

  useEffect(() => {
    if (audioEnabled) narrate(NARRATIONS[activeStation]());
    return () => stopNarration();
  }, [activeStation, audioEnabled]);

  function completeStation(i) {
    SFX.levelUp();
    const newCompleted = [...completed];
    newCompleted[i] = true;
    setCompleted(newCompleted);

    if (newCompleted.every(Boolean)) {
      setTimeout(() => onComplete(newCompleted), 600);
    } else {
      const next = newCompleted.findIndex(c => !c);
      if (next >= 0) setActiveStation(next);
    }
  }

  return (
    <div className="simulate-phase">
      {/* Station tabs */}
      <div className="station-tabs">
        {STATIONS.map((st, i) => (
          <button
            key={st.id}
            className={`station-tab ${i === activeStation ? 'active' : ''} ${completed[i] ? 'complete' : ''}`}
            onClick={() => setActiveStation(i)}
          >
            {completed[i] && <div className="tab-check">✓</div>}
            <span>{st.emoji}</span>
            <span>{STATIONS[i].label.replace(/^[^ ]+ /, '')}</span>
          </button>
        ))}
      </div>

      {/* Station content */}
      <div className="station-content">
        {/* Station header */}
        <div style={{ marginBottom: 16 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--text-primary)' }}>
            {STATIONS[activeStation].label}
          </h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{STATIONS[activeStation].desc}</p>
        </div>

        {/* Station components */}
        {activeStation === 0 && <BlockBuilderStation onComplete={() => completeStation(0)} />}
        {activeStation === 1 && <PlaceValueStation onComplete={() => completeStation(1)} />}
        {activeStation === 2 && <NumberLineStation onComplete={() => completeStation(2)} />}
      </div>

      {/* All complete */}
      {completed.every(Boolean) && (
        <div style={{
          background: 'rgba(76,175,80,0.14)',
          border: '2px solid rgba(76,175,80,0.50)',
          borderRadius: 12, padding: '16px', textAlign: 'center',
          animation: 'bounceIn 0.5s ease'
        }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎉</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--green-deep)' }}>
            All 3 stations complete! Ready to play?
          </div>
          <button className="btn btn-success" style={{ marginTop: 12 }} onClick={() => onComplete(completed)}>
            🎮 Start the Play Phase! →
          </button>
        </div>
      )}
    </div>
  );
}
