// Writes docs/COVERAGE.md from the KTP data and the lesson content. Fails when something is missing.
import { writeFileSync } from 'node:fs';
import { BUILDINGS, DISTRICT, GRADES, KTP, LESSONS, PROJECTS } from '../src/content/index.ts';
const kinds: Record<string, number> = {}; let gaps = 0, ms = 0, md = '# Отчёт о покрытии учебной программы\n\nСоздаётся командой `npm run coverage` из КТП (`src/content/ktp.json`) и материалов уроков.\n\n';
for (const g of GRADES) {
  const rows = KTP.filter(l => l.grade === g); md += `## ${g} класс: ${DISTRICT[g].name[1]}\n\n| Неделя | Урок | Даты | Тема (КТП) | Коды | Здание | Карточки | Вопросы | Миссии 1–5 | Заметка |\n|---|---|---|---|---|---|---|---|---|---|\n`;
  for (const l of rows) { const x = LESSONS[g][l.week - 1], full = x.cards.length >= 3 && x.quiz.length >= 3 && x.ms.length === 5 && !!x.algo && !!x.ex && x.ask.every(Boolean); if (!full) gaps++; ms += x.ms.length; x.ms.forEach(m => { kinds[m.kind] = (kinds[m.kind] ?? 0) + 1; }); md += `| ${l.week} | ${l.lesson} | ${l.dates} | ${l.title} | ${l.objectives.map(o => o.code).join(', ')} | ${BUILDINGS[l.week - 1][1]} | ${x.cards.length} | ${x.quiz.length} | ${x.ms.map(m => m.kind).join(', ')} | ${l.note ?? ''} |\n`; }
  md += `\nИтоговый проект: ${PROJECTS[g].title[1]}\n\n`;
}
const codes = new Set(KTP.flatMap(l => l.objectives.map(o => o.code))); md += `## Итог\n\n- Уроков: ${KTP.length} из 50, с неполными материалами: ${gaps}\n- Целей обучения: ${codes.size}\n- Миссий: ${ms} (${Object.entries(kinds).map(([k, n]) => `${k}: ${n}`).join(', ')})\n- Итоговых проектов: ${GRADES.length}\n`;
writeFileSync('docs/COVERAGE.md', md); console.log(md.split('## Итог')[1]); process.exit(gaps || KTP.length !== 50 || ms !== 250 ? 1 : 0);
