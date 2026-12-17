// Plays one pretend answer in both panes on the same clock, then loops.
// Driven by elapsed time, not timers, so every loop looks the same and a recording can start anywhere.
import { defineElement } from '../../src';

defineElement();

const params = new URLSearchParams(location.search);
if (params.has('clean')) document.body.classList.add('clean');
const setTheme = (light: boolean) => {
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  themeToggle.textContent = light ? 'Dark theme' : 'Light theme';
};

const answer =
  'Kiln Coffee opens at 6:30, two minutes from the east exit. It’s quiet before eight, with long tables and plenty of outlets.'.split(' ');

// Seconds from the question. Both panes get the first words at WRITE and the last at DONE.
const SEARCH = 2.5;
const WRITE = 6;
const DONE = 9.5;
const END = 10;
const LOOP = 12.5; // a pause on the finished answer before it starts again

const steps = {
  thinking: 'Thinking about your question',
  searching: 'Searching nearby cafés',
  writing: 'Writing the answer',
  done: 'Answer ready',
} as const;
type Step = keyof typeof steps;

const $ = <T extends Element>(sel: string): T => {
  const el = document.querySelector<T>(sel);
  if (!el) throw new Error(`Missing ${sel}`);
  return el;
};
const genericStatus = $<HTMLElement>('[data-generic-status]');
const genericAnswer = $<HTMLElement>('[data-generic-answer]');
const mullingStatus = $<HTMLElement>('[data-mulling-status]');
const loader = $<HTMLElement>('mulling-status');
const label = $<HTMLElement>('[data-mulling-label]');
const mullingAnswer = $<HTMLElement>('[data-mulling-answer]');
const progress = $<HTMLElement>('[data-progress]');
const clock = $<HTMLElement>('[data-clock]');
const themeToggle = $<HTMLButtonElement>('[data-theme-toggle]');

setTheme(params.get('theme') === 'light');

let start = performance.now();
let shownStep: Step | undefined;
let shownWords = -1;

const stepAt = (t: number): Step => (t < SEARCH ? 'thinking' : t < WRITE ? 'searching' : t < DONE ? 'writing' : 'done');
const wordsAt = (t: number) => (t < WRITE ? 0 : t >= DONE ? answer.length : Math.ceil(((t - WRITE) / (DONE - WRITE)) * answer.length));

const frame = (now: number) => {
  let t = (now - start) / 1000;
  if (t >= LOOP) {
    start = now;
    t = 0;
  }

  const step = stepAt(t);
  if (step !== shownStep) {
    shownStep = step;
    loader.setAttribute('state', step);
    label.textContent = steps[step];
    mullingStatus.classList.toggle('is-done', step === 'done');
  }

  const n = wordsAt(t);
  if (n !== shownWords) {
    shownWords = n;
    const text = answer.slice(0, n).join(' ');
    mullingAnswer.textContent = text;
    genericAnswer.textContent = text;
    // The generic pane shows its spinner until the first words, then nothing: no step, no finish.
    genericStatus.hidden = n > 0;
  }

  const shown = Math.min(t, END);
  progress.style.width = `${(shown / END) * 100}%`;
  clock.textContent = `${shown.toFixed(1)} s`;
  requestAnimationFrame(frame);
};
requestAnimationFrame(frame);

$<HTMLButtonElement>('[data-replay]').addEventListener('click', () => {
  start = performance.now();
});
themeToggle.addEventListener('click', () => setTheme(document.documentElement.dataset.theme !== 'light'));
