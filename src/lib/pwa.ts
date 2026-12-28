// Installable app: icon on the home screen, own window, and lessons with Python that open without internet after the first visit.
import { useSyncExternalStore } from 'react';
let ev: any = null, ver = 0; const subs = new Set<() => void>(), tell = () => { ver++; subs.forEach(f => f()); };
const alone = () => matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;
export function useInstall(): any { useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, () => ver); return alone() || (window as any).claude ? 'done' : ev; }
export function startPwa() {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; tell(); }); addEventListener('appinstalled', () => { ev = null; tell(); });
  if (import.meta.env.PROD && 'serviceWorker' in navigator && !(window as any).claude) addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(r => r.active?.postMessage('heavy')).catch(() => {}); });
  navigator.storage?.persist?.().catch(() => {});
}
