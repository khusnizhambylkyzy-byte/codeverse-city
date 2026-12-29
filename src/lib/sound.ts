import { getRoot } from './store';
/** Small synthesised game sounds. Off until the pupil turns them on (a class may have thirty devices). */
let ac: AudioContext | null = null;
const N = { tap: [[520, 0, .05]], step: [[330, 0, .06], [440, .07, .06]], coin: [[988, 0, .08], [1319, .08, .16]], level: [[523, 0, .1], [659, .1, .1], [784, .2, .2]], win: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1047, .36, .34]] } as Record<string, number[][]>;
export function sfx(k: 'tap' | 'step' | 'coin' | 'level' | 'win') {
  if (!getRoot().settings.sound) return;
  try { ac ??= new AudioContext(); if (ac.state === 'suspended') void ac.resume(); for (const [f, at, len] of N[k]) { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(k === 'tap' ? .05 : .12, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02); } } catch {}
}
