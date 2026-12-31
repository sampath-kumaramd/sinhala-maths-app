// Checks the maths of every chapter by calculation. Run it with: npm test
// It reads the text a student sees, works it out separately, and compares. It exits with an error if anything is wrong.
import { check } from './lib/maths.js'
import * as fund from './lib/fundamentals.js'
import * as quad from './lib/quadratics.js'
import { act, average, clock, fresh } from './lib/engine.js'

const PER_LEVEL = 600
const ev = (s, x = 0, y = 0) => {
  const e = s.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d+)⁄(\d+)/g, '($1/$2)').replace(/²/g, '**2')
    .replace(/(\d|\))\s*(?=[xy(])/g, '$1*').replace(/([xy])(?=\()/g, '$1*').replace(/-\s*([xy])\*\*2/g, '-1*($1)**2').replace(/x/g, '(X)').replace(/y/g, '(Y)')
  return new Function('X', 'Y', 'return ' + e)(x, y)
}
const near = (a, b) => Math.abs(a - b) < 1e-6
const fill = (t, v) => t.replace(/`/g, '').replace(/\{(\+?)(\d)\}/g, (_, p, i) => p ? (v[i] < 0 ? '− ' : '+ ') + Math.abs(v[i]) : String(v[i]).replace('-', '−'))
const sinhala = /[\u0D80-\u0DFF]/, pts = [[-3.5, 2], [-1, 5], [.7, -4], [2, 3], [11, -1]]
let N = 0; const bad = new Set()
const A = (c, m) => { N++; if (!c) bad.add(m) }

function common(C, p) {
  const q = C.build(p), id = C.id + JSON.stringify(p)
  A(!/undefined|NaN|Infinity/.test(JSON.stringify(q)), 'text ' + id)
  A(q.ans.every(Number.isInteger), 'whole answers ' + id)
  A(q.ans.every(a => String(Math.abs(a)).length <= 4), 'answer too long to type ' + id)
  A(check(q, q.ans).every(Boolean), 'marks right as wrong ' + id)
  A(q.hints.length === 2 && q.steps.length > 0, 'hints and steps ' + id)
  for (const t of [q.ask, ...q.hints, ...q.steps.map(s => s[1])]) A((t.match(/`/g) || []).length % 2 === 0 && !/-\d/.test(t), 'markup ' + id + t)
  for (let k = 0; k < q.ans.length; k++) for (const w0 of [q.ans[k] + 1, -q.ans[k] || 7]) {
    const w = [...q.ans]; w[k] = w0
    A(!check(q, w).every(Boolean), 'accepts wrong ' + id); const y = q.why(w); A(y && !/undefined|NaN/.test(y), 'feedback ' + id)
  }
  return [q, id]
}
const mathsIn = q => [...q.steps.map(s => s[0]), ...[...q.steps.map(s => s[1]), ...q.hints].flatMap(t => [...t.matchAll(/`([^`]*=[^`]*)`/g)].map(m => m[1]))].filter(l => l.includes('=') && !sinhala.test(l) && !l.includes('%'))

function checkFund(p) {
  const C = fund, [q, id] = common(C, p), ans = q.ans, S = p.s
  const x = +(q.ask.match(/`x = ([−\d]+)`/)?.[1].replace('−', '-') ?? NaN), sub = !isNaN(x)
  // the shown expression equals the filled-in answer
  if (q.show && !q.show.includes(':')) for (const [a, b] of sub ? [[x, 0]] : pts) {
    for (const t of q.tpl.filter(t => t.startsWith('`='))) A(near(ev(q.show, a, b), ev(fill(t, ans).slice(1), a, b)), 'answer ' + id)
    for (const [m] of q.steps) if (!m.includes('=') && !m.includes(':')) A(near(ev(q.show, a, b), ev(m, a, b)), 'step ' + m + id)
  }
  for (const l of mathsIn(q)) { const s = l.split('='); for (const [a, b] of sub ? [[x, 0]] : pts) if (l !== `x = ${x < 0 ? '−' + -x : x}`) for (let i = 1; i < s.length; i++) A(near(ev(s[0], a, b), ev(s[i], a, b)), 'line ' + l + id) }
  // word problems, worked out from the numbers printed in the question
  const nums = [...q.ask.matchAll(/`([^`]*)`/g)].map(m => m[1]), num = t => ev(t.replace('%', ''))
  if (S === 0 && p.t === 5) A(ans[0] === num(nums[0]) - num(nums[1]), 'temperature ' + id)
  if (S === 2 && p.t !== 'gap') {
    if (p.t === 5) A(near(ans[0], num(nums[0]) * num(nums[1])), 'of ' + id)
    else { if (p.t === 6) A(near(ans[0] / ans[1], 1 - num(nums[0]) - num(nums[1])), 'cake ' + id); for (let g = 2; g <= ans[1]; g++) A(ans[0] % g || ans[1] % g, 'simplest ' + id); A(ans[0] > 0 && ans[0] < ans[1], 'proper ' + id) }
  }
  if (S === 3 && p.t !== 'gap') { const [a, b] = nums.map(num)
    A(near(ans[0], [() => a * b / 100, () => b / a * 100, () => a * (100 - b) / 100, () => a * (100 + b) / 100, () => b / (1 - a / 100)][p.t]()), 'percent ' + id) }
  if (S === 4 && p.t !== 'gap') { const r = (nums.find(t => t.includes(':')) || '0').split(':').map(Number), f = nums.filter(t => !t.includes(':')).map(num)
    if (p.t === 0) { const [a, b] = q.show.split(':').map(Number); A(a * ans[1] === b * ans[0], 'ratio ' + id); for (let g = 2; g <= ans[0]; g++) A(ans[0] % g || ans[1] % g, 'simplest ' + id) }
    if (p.t === 4) { const [a, b, c] = q.tpl[0].match(/\d+/g).map(Number); A(a * ans[0] === b * c, 'equal ratio ' + id) }
    if (p.t === 1 || p.t === 5) A(ans.reduce((a, b) => a + b) === f[0] && ans.every((v, i) => v * r[0] === ans[0] * r[i]), 'share ' + id)
    if (p.t === 2) A(f[0] * r[1] === ans[0] * r[0], 'mix ' + id)
    if (p.t === 3) A(ans[0] - ans[1] === f[0] && ans[0] * r[1] === ans[1] * r[0], 'difference ' + id) }
}

function checkQuad(p) {
  const [q, id] = common(quad, p), L = p.s, ans = q.ans
  if (q.un) A(check(q, ans.map((a, i) => { const g = q.un.find(g => g.includes(i)); return g ? ans[g[0] + g[1] - i] : a })).every(Boolean), 'swap ' + id)
  if ([0, 1, 3].includes(L)) for (const [x] of pts) {
    for (const t of q.tpl) if (/^`=/.test(t)) A(near(ev(q.show, x), ev(fill(t, ans).slice(1), x)), 'answer ' + id)
    A(near(ev(q.show, x), ev(q.steps.at(-1)[0], x)), 'last step ' + id)
  }
  const sol = L === 2 ? [ans.at(-1)] : L === 4 ? ans.slice(-2) : L === 5 ? [ans.at(-1)] : null
  if (q.show.includes('=')) for (const x of sol) { const [a, b] = q.show.split('='); A(near(ev(a, x), ev(b, x)), 'root ' + id) }
  for (const l of [...mathsIn(q), ...q.tpl.map(t => fill(t, ans)).filter(l => l.includes('=') && !sinhala.test(l) && l.trim()[0] !== '=')]) {
    const [a, b] = l.split('=')
    if (!sol || !l.includes('x')) { for (const [x] of pts) A(near(ev(a, x), ev(b, x)), 'line ' + l + id); continue }
    const always = pts.every(([x]) => near(ev(a, x), ev(b, x))), oneRoot = L === 5 && /^x = −/.test(l) || L === 4 && /^x( [+−] \d+)?$/.test(a.trim())
    if (!oneRoot) for (const x of sol) A(always || near(ev(a, x), ev(b, x)), 'step ' + l + id)
  }
  if (L === 5 && p.t !== 'gap') { const f = q.ask.match(/\d+/g).map(Number), x = ans.at(-1)
    if (p.t < 2) A(x * (x + f[0]) === f[1], 'word ' + id)
    if (p.t === 2) A(x + f[0] * x === f[1], 'ages ' + id)
    if (p.t === 3) A(f[1] * (x + f[0]) + f[2] * x === f[3], 'shop ' + id) }
}

for (const [C, run] of [[fund, checkFund], [quad, checkQuad]]) {
  A(C.SKILLS.length === C.GAPS.length && C.SKILLS.length === C.TEST.length, C.id + ' needs one gap question and one test question per lesson')
  C.SKILLS.forEach((k, s) => {
    run({ s, t: 'gap' }); k.ex.forEach(run); A(k.ex.length === 3, `${C.id} lesson ${s} needs one example per level`); run(C.TEST[s])
    for (let lv = 0; lv < 3; lv++) { const seen = new Set(); for (let i = 0; i < PER_LEVEL; i++) { const p = C.gen(s, lv); seen.add(JSON.stringify(p)); run(p) } A(seen.size >= 12, `${C.id} lesson ${s} level ${lv} has only ${seen.size} different questions`) }
  })
}
// The question clock: hints and second tries count, time away from the app and reading the answer do not.
{
  const real = Date.now; let t = 1e12; Date.now = () => t
  const wait = s => { t += s * 1000 }, type = (S, v) => { v.forEach((x, i) => { S = act(S, fund, 'slot', i); for (const c of (x < 0 ? '−' : '') + Math.abs(x)) S = act(S, fund, 'key', c) }); return S }
  let S = fresh(); S.p.fund[0].lv = 1                        // straight to questions alone
  S = act(act(S, fund, 'learn', 0), fund, 'level', 0); S = act(S, fund, 'practise')
  const right = () => fund.build(S.se.q).ans
  wait(10); S = act(S, fund, 'pause'); wait(300); S = act(S, fund, 'resume'); wait(5)
  S = act(type(S, right()), fund, 'check'); wait(60); S = act(S, fund, 'pause'); S = act(S, fund, 'resume'); S = act(S, fund, 'next')
  A(S.p.fund[0].tm[0][0] === 1 && S.p.fund[0].tm[0][1] === 15000, 'clock: 15 s expected, got ' + S.p.fund[0].tm)
  S = act(type(S, right().map(x => x + 1)), fund, 'check'); wait(20); S = act(S, fund, 'hint'); wait(5); S = act(type(S, right()), fund, 'check')
  A(average(S.p.fund[0], 0) === 20000 && average(S.p.fund[0]) === 20000 && average(S.p.fund[1]) === null, 'clock: average of 15 s and 25 s')
  A(S.se.times.map(x => x.how).join() === 'clean,ok', 'clock: one entry per question')
  A(clock(65400) === '1:05' && clock(59600) === '1:00', 'clock: how a time is written')
  Date.now = real
}
console.log(`${N} checks, ${bad.size} bad`)
if (bad.size) { console.log([...bad].slice(0, 20).join('\n')); process.exit(1) }
