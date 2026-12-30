'use strict';
// npm test: sprawdza spójność bazy pytań i losowania
const assert = require('assert');
const { RULES, QUESTIONS, mix, fork, make, forecast } = require('./public/questions.js');
const all = QUESTIONS.flat();
assert.strictEqual(new Set(all.map(q => q.q)).size, all.length, 'powtórzone pytanie');
for (const q of all) {
  assert(q.a.length === 4 && q.a.every(Boolean) && new Set(q.a).size === 4, 'złe odpowiedzi: ' + q.q);
  assert(RULES.CATS[q.cat], 'nieznana kategoria: ' + q.q);
  assert(q.q.length <= 75 && q.a.every(a => a.length <= 30), 'za długie: ' + q.q);
}
QUESTIONS.forEach((t, k) => {
  // Najgorszy przypadek: 6 osób, 3 etapy na poziom, dwa pytania na rozwidlenie i po jednym obejściu
  const o = mix(t.map((_, i) => i), Math.random), used = [];
  for (let i = 0; i < 18; i++) { const [a, b] = fork(o, k); assert(t[a].cat !== t[b].cat, 'te same kategorie'); used.push(a, b); }
  for (let i = 0; i < 6; i++) used.push(o.pop());
  assert(!used.includes(undefined) && new Set(used).size === 42, 'zabrakło pytań');
  t.forEach((q, i) => { const m = make(k, i, Math.random); assert.strictEqual(m.a[m.ok], q.a[0]); });
});
for (let i = 0; i < 200; i++) { const w = forecast(Math.random); assert(w.length === 12 && !w[0] && w.filter(Boolean).length === 5); }
console.log(`OK: ${all.length} pytań (${QUESTIONS.map(t => t.length).join(' + ')}), ciekawostek: ${all.filter(q => q.fact).length}`);
