import type { T } from '../content/dsl';
export type Lang = 'kk' | 'ru' | 'en';
export const LANGS: [Lang, string][] = [['kk', 'Қазақша'], ['ru', 'Русский'], ['en', 'English']];
let cur: Lang = 'kk';
export const setLang = (l: Lang) => { cur = l; if (typeof document !== 'undefined') document.documentElement.lang = l; };
export const lang = () => cur;
export const li = () => (cur === 'kk' ? 0 : cur === 'ru' ? 1 : 2);
/** Inline translation: every interface string lives next to where it is used, in all three languages. */
export const tr = (kk: string, ru: string, en: string) => [kk, ru, en][li()];
export const L = (t: T | string) => (typeof t === 'string' ? t : t[li()]);
const KM = ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'];
// Many browsers have no Kazakh month names, so they are written here.
export const fdate = (t: number) => { const d = new Date(t); return cur === 'kk' ? `${d.getFullYear()} ж. ${d.getDate()} ${KM[d.getMonth()]}` : d.toLocaleDateString(cur === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
