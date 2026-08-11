// src/utils/narration.js
// Phase narration scripts — text must exactly match UI component text (strict parity)
// CONTENT POLICY: Only paragraphs and questions narrated — NEVER titles/headings

import { say, ask, cheer, emphasize, think, instruct, encourage } from './audio.js';

// ─── Phase 1 — Wonder ────────────────────────────────────────────
export function wonderNarration() {
  return [
    say("A hawker uncle has one hundred fishballs on each tray."),
    ask("He has three full trays. How many fishballs is that?"),
    think("Hmm... can you figure it out before we open the trays?"),
  ];
}

// ─── Phase 2 — Story panels ──────────────────────────────────────
export function storyPanel1Narration() {
  return [
    say("Wei Ming goes to the wet market with his grandmother every Saturday."),
    say("Today they are counting eggs for a big order!"),
  ];
}

export function storyPanel2Narration() {
  return [
    say("One full tray has one hundred eggs."),
    emphasize("That is ONE HUNDRED. We write it as 100."),
    say("It has the digit 1 in the hundreds place, and zeros in the tens and ones places."),
  ];
}

export function storyPanel3Narration() {
  return [
    say("Two trays have two hundred eggs. Three trays have three hundred eggs."),
    say("We are counting in hundreds: one hundred, two hundred, three hundred, all the way to one thousand!"),
  ];
}

export function storyPanel4Narration() {
  return [
    say("Wei Ming finds two full trays, three rows of ten, and five single eggs."),
    emphasize("That gives us two hundred and thirty-five eggs altogether!"),
  ];
}

export function storyPanel5Narration() {
  return [
    say("Two hundred and thirty-five is written as 235."),
    say("In expanded form: 200 plus 30 plus 5 equals 235."),
    cheer("Now YOU can build any number up to one thousand!"),
  ];
}

export const STORY_NARRATIONS = [
  storyPanel1Narration,
  storyPanel2Narration,
  storyPanel3Narration,
  storyPanel4Narration,
  storyPanel5Narration,
];

// ─── Phase 3 — Simulate stations ─────────────────────────────────
export function simulateStation1Intro() {
  return [
    instruct("Let's build numbers using hundreds, tens, and ones blocks!"),
    instruct("Drag the blue hundred flats, orange ten rods, and green unit cubes to make the target number."),
  ];
}

export function simulateStation2Intro() {
  return [
    instruct("Now let's fill in the place value chart."),
    ask("How many hundreds, tens, and ones does this number have?"),
  ];
}

export function simulateStation3Intro() {
  return [
    instruct("Great work! Now let's place numbers on the number line and compare them."),
    ask("Which number is greater? Look at the hundreds digit first!"),
  ];
}

// ─── Phase 4 — Practice feedback ─────────────────────────────────
export function correctNarration() {
  return [cheer("Brilliant! You know your hundreds!")];
}

export function incorrectNarration() {
  return [encourage("Let's look at the place value chart again!")];
}

export function hint1Narration(h, t, o) {
  return [think(`The hundreds digit is ${h}. The tens digit is ${t}. The ones digit is ${o}.`)];
}

// ─── Phase 5 — Reflect ───────────────────────────────────────────
export function reflectQuestionNarration() {
  return [
    ask("What does the hundreds digit in a number tell us?"),
    think("Think about the egg trays from the story. Can you explain it?"),
  ];
}
