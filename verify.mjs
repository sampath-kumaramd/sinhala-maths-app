// Checks the maths of every chapter by calculation. Run it with: npm test
// It reads the text a student sees, works it out separately, and compares. It exits with an error if anything is wrong.
import { check } from './lib/maths.js'
import * as fund from './lib/fundamentals.js'
import * as quad from './lib/quadratics.js'
import * as exam from './lib/exam.js'
import basics from './lib/basics.js'
import grade10 from './lib/grade10.js'
import { SIZE, act, average, clock, fresh, load } from './lib/engine.js'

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

// Exam practice. Nothing here uses the chapter's own formulas: each question is read as a student reads it, then solved the long way,
// by adding year by year, writing out every term, trying every value or listing every outcome.
function checkExam(p) {
  const [q, id] = common(exam, p), ans = q.ans, ok = (c, m) => A(c, m + ' ' + id), same = l => ok(ans.length === l.length && l.every((v, i) => near(v, ans[i])), `answer ${l} expected, app says ${ans}:`)
  const tidy = s => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1'), val = (s, x, y) => ev(tidy(s), x, y)
  const nums = [...q.ask.matchAll(/`([^`]*\d[^`]*)`/g)].map(m => +tidy(m[1].split('=').pop()).replace('−', '-').replace('%', '')), rows = (q.tab || []).slice(1).map(r => r.map(c => c.split(' – ').map(v => +v.replace('−', '-'))))
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), total = a => a.reduce((x, y) => x + y, 0), low = ([a, b]) => { let g = a; while (a % g || b % g) g--; return [a / g, b / g] }
  const S = p.s, gap = p.t === 'gap'
  // every line of working is true
  for (const [l] of q.steps) if (l.includes('=') && !/[xy]/.test(l)) { const [a, ...b] = l.split('='); for (const c of b) ok(near(val(a), val(c)), 'line ' + l) }
  for (const t of [...q.hints, ...q.steps.map(s => s[1])]) for (const [, l] of t.matchAll(/`([^`]*=[^`]*)`/g)) if (!/[a-zA-Z∪∩]/.test(l)) { const [a, b] = l.split('='); ok(near(val(a), val(b)), 'line ' + l) }
  if (gap) for (const l of q.tpl.map(t => fill(t, ans)).filter(l => /^[\d×+÷ ]+=[\d ]+$/.test(l))) { const [a, b] = l.split('='); ok(near(val(a), val(b)), 'gap line ' + l) }

  if (S === 0) {
    if (gap || p.t === 0) { const [P, r, T] = nums; let i = 0; for (let y = 0; y < T; y++) i += P * r / 100; same(gap ? [P * r / 100, i, P + i] : [i, P + i]) }
    if (p.t === 1) { const [F, r, I] = nums; ok(I > F, 'income above the free part'); same([(I - F) / 100 * r]) }
    if (p.t === 2) { const [m, V, d] = nums; let k = 0, left = V; while (left >= m) { left -= m; k++ } ok(left === 0, 'whole shares'); same([k, k * d]) }
    if (p.t === 3) { const [P, r, T] = nums; let b = P; const each = range(1, T).map(() => { const i = b * r / 100; b += i; return i }); same([...each, b]) }
    if (p.t === 4) { const [r, D] = nums; ok(near(ans[0] * r / 100, D), 'duty') }
  }
  if (S === 1) {
    const t = gap ? 0 : p.t, shown = (q.show || `${nums[0]}, ${nums[0] + nums[1]}, …`).split(', ').filter(v => v !== '…').map(v => +v.replace('−', '-')), geo = t > 3
    const next = geo ? v => v * shown[1] / shown[0] : v => v + shown[1] - shown[0]
    for (let i = 1; i < shown.length; i++) ok(near(next(shown[i - 1]), shown[i]), 'shown terms')
    const terms = [shown[0]]; while (terms.length < 40) terms.push(next(terms.at(-1)))
    const k = t === 2 ? nums[2] : nums[0]
    if (gap) same([shown[1] - shown[0], k - 1, terms[k - 1]])
    else if (t === 3) same([terms.indexOf(nums[0]) + 1])
    else same(t === 0 ? [shown[1] - shown[0], terms[k - 1]] : t === 4 ? [shown[1] / shown[0], terms[k - 1]] : [terms[k - 1], total(terms.slice(0, k))])
  }
  if (S === 2) {
    const shop = p.t === 1, eqs = shop ? [nums.slice(0, 3), nums.slice(3, 6)].map(([a, b, c]) => `${a}x + ${b}y = ${c}`) : q.show.split('<br>'), [x, y] = ans.slice(-2)
    const at = (l, x, y) => { const [a, b] = l.split('='); return val(a, x, y) - val(b, x, y) }
    for (const l of eqs) ok(near(at(l, x, y), 0), 'solution fits ' + l)
    const [[a, b], [c, d]] = eqs.map(l => [at(l, 1, 0) - at(l, 0, 0), at(l, 0, 1) - at(l, 0, 0)]); ok(!near(a * d, b * c), 'one solution only')
    for (const [l] of q.steps) ok(near(at(l, x, y), 0), 'step ' + l)
    if (gap) ok(ans[1] === ans[0] * ans[2], 'gap')
  }
  if (S === 3) {
    const true_ = (l, x) => { const [, a, o, b] = l.match(/^(.*?) ([<≤>≥]) (.*)$/), d = val(a, x) - val(b, x); return near(d, 0) ? '≤≥'.includes(o) : (d < 0) === '<≤'.includes(o) }
    const all = range(-60, 60), fits = all.filter(x => true_(q.show, x)), half = range(-120, 120).map(v => v / 4)
    for (const [l] of q.steps) if (/[<≤>≥]/.test(l)) ok(half.every(x => true_(l, x) === true_(q.show, x)), 'step ' + l)
    for (const [, l] of q.hints.join(' ').matchAll(/`([^`]*[<≤>≥][^`]*)`/g)) ok(half.every(x => true_(l, x) === true_(q.show, x)), 'hint ' + l)
    if (p.t === 1) { const five = fits.filter(x => Math.abs(x) <= 5); ok(ans[1] === five.length, 'count'); ok(q.steps.at(-1)[0] === five.map(x => x < 0 ? '−' + -x : '' + x).join(', '), 'list'); const [a, b] = q.show.split(/ [<≤>≥] /); ok(near(val(a, ans[0]), val(b)), 'boundary') }
    else { const largest = fits.includes(-60); ok(ans.at(-1) === (largest ? Math.max(...fits) : Math.min(...fits)), 'whole number'); ok(q.ask.includes('විශාලතම') === largest || gap, 'largest or smallest')
      ok(half.every(x => true_(fill(q.tpl.at(-2), ans), x) === true_(q.show, x)), 'solution') }
  }
  if (S === 4) {
    if (gap || p.t < 2) { // build the two sets person by person
      const [N, a, b, c] = gap ? nums : p.t ? [nums[0], nums[1], nums[2], ans[0]] : [99, nums[0], nums[1], nums[2]]
      const X = new Set(range(1, a)), Y = new Set(range(a - c + 1, a - c + b)), either = new Set([...X, ...Y]).size, only = [...X].filter(v => !Y.has(v)).length
      ok([...X].filter(v => Y.has(v)).length === c && c >= 0, 'both')
      if (gap) same([only, [...Y].filter(v => !X.has(v)).length, either, N - either]); else if (p.t) { ok(N - either === nums[3], 'neither'); same([c, only]) } else same([either, only])
      if (q.fig) { const seen = [...q.fig.matchAll(/<text[^>]*>(\d+)</g)].map(m => +m[1]); ok(seen[0] === only && seen[1] === c && seen[2] === b - c, 'picture') }
    } else { // list every outcome
      const [r, b] = nums, bag = range(1, r + b), red = v => v <= r, back = !q.ask.includes('නොදමා')
      const outs = p.t === 2 ? bag.map(v => [v]) : bag.flatMap(u => bag.filter(v => back || v !== u).map(v => [u, v])); same(low([outs.filter(o => o.every(red)).length, outs.length]))
    }
  }
  if (S === 5) { // write out the whole list of data
    const grouped = rows[0][0].length === 2, data = rows.flatMap(r => Array(r.at(-1)[0]).fill(grouped ? (r[0][0] + r[0][1]) / 2 : r[0][0])), N = data.length, M = total(data) / N
    if (p.t === 2) { const [A0, , K] = nums; rows.forEach(r => ok((r[0][0] + r[0][1]) / 2 - A0 === r[1][0], 'd column')); same([total(data.map(v => v - A0)), M, M * K]) }
    else same(p.t === 1 ? [data[0], total(data), M] : [N, total(data), M])
  }
}

for (const [C, run] of [[fund, checkFund], [quad, checkQuad], [exam, checkExam]]) {
  A(C.SKILLS.length === C.GAPS.length && C.SKILLS.length === C.TEST.length, C.id + ' needs one gap question and one test question per lesson')
  C.SKILLS.forEach((k, s) => {
    run({ s, t: 'gap' }); k.ex.forEach(run); A(k.ex.length === 3, `${C.id} lesson ${s} needs one example per level`); run(C.TEST[s])
    for (let lv = 0; lv < 3; lv++) { const seen = new Set(); for (let i = 0; i < PER_LEVEL; i++) { const p = C.gen(s, lv); seen.add(JSON.stringify(p)); run(p) } A(seen.size >= 12, `${C.id} lesson ${s} level ${lv} has only ${seen.size} different questions`) }
  })
}
// Grade 11 questions that are written but not shown yet
for (const s of exam.LATER) for (let i = 0; i < PER_LEVEL; i++) checkExam(exam.later(s))
// Grade 10 must not show grade 11 work: shares and compound interest, geometric progressions, x on both sides, taking twice without putting back
for (const q of [exam.TEST, exam.SKILLS.map(k => k.ex), Array.from({ length: 6 * 3 * PER_LEVEL }, (_, i) => exam.gen(i % 6, Math.floor(i / 6) % 3))].flat(2)) A(!(q.s === 0 && [2, 3].includes(q.t) || q.s === 1 && q.t > 3 || q.s === 3 && q.r || q.s === 4 && q.t === 3), 'grade 11 question in grade 10 ' + JSON.stringify(q))
// The sections keep every lesson together with its own questions
for (const C of [basics, grade10]) {
  A(C.SKILLS.length === SIZE[C.id] && C.TEST.length === SIZE[C.id], 'size of section ' + C.id)
  C.SKILLS.forEach((k, s) => { A(k.pre === null || k.pre < s, 'lesson before ' + k.name)
    for (const q of [C.TEST[s], { s, t: 'gap' }, ...k.ex, ...[0, 1, 2].map(lv => C.gen(s, lv))]) { const b = C.build(q); A(q.s === s && check(b, b.ans).every(Boolean), 'section question ' + JSON.stringify(q)) } })
}
// Progress from before the sections moves to the right lessons
{
  const box = {}, k = (st, box) => ({ st, lv: 1, box, due: 9 }), row = b => Array.from({ length: 6 }, (_, i) => k('strong', b + i)); globalThis.localStorage = { getItem: x => box[x] ?? null }
  A(load().v === 'start' && load().p.base.length === 9, 'first visit')
  box['ganitha-gama-2'] = JSON.stringify({ nick: 'අ', sol: 4, p: { fund: row(0), quad: row(10), exam: row(20) } }); let S = load()
  A(S.v === 'start' && S.name === 'අ' && S.sol === 4, 'old student is asked for a grade')
  A(S.p.base.map(x => x.box).join() === '0,1,2,3,4,5,10,11,12' && S.p.g10.map(x => x.box).join() === '13,14,15,20,21,22,23,24,25', 'old progress in the right lessons')
  delete box['ganitha-gama-2']; box['ganitha-piyawara-1'] = JSON.stringify({ sk: row(30) }); A(load().p.g10[0].box === 33 && load().p.g10[0].lv === 3, 'progress from the first app')
  box['ganitha-piyawara-2'] = JSON.stringify(act(load(), basics, 'enter', { name: ' අමල් ', grade: 10 })); S = load(); A(S.v === 'home' && S.name === 'අමල්' && S.grade === 10, 'returning student')
}
// The question clock: hints and second tries count, time away from the app and reading the answer do not.
{
  const real = Date.now; let t = 1e12; Date.now = () => t
  const wait = s => { t += s * 1000 }, type = (S, v) => { v.forEach((x, i) => { S = act(S, basics, 'slot', i); for (const c of (x < 0 ? '−' : '') + Math.abs(x)) S = act(S, basics, 'key', c) }); return S }
  let S = fresh(); S.p.base[0].lv = 1                        // straight to questions alone
  S = act(act(S, basics, 'learn', 0), basics, 'level', 0); S = act(S, basics, 'practise')
  const right = () => basics.build(S.se.q).ans
  wait(10); S = act(S, basics, 'pause'); wait(300); S = act(S, basics, 'resume'); wait(5)
  S = act(type(S, right()), basics, 'check'); wait(60); S = act(S, basics, 'pause'); S = act(S, basics, 'resume'); S = act(S, basics, 'next')
  A(S.p.base[0].tm[0][0] === 1 && S.p.base[0].tm[0][1] === 15000, 'clock: 15 s expected, got ' + S.p.base[0].tm)
  S = act(type(S, right().map(x => x + 1)), basics, 'check'); wait(20); S = act(S, basics, 'hint'); wait(5); S = act(type(S, right()), basics, 'check')
  A(average(S.p.base[0], 0) === 20000 && average(S.p.base[0]) === 20000 && average(S.p.base[1]) === null, 'clock: average of 15 s and 25 s')
  A(S.se.times.map(x => x.how).join() === 'clean,ok', 'clock: one entry per question')
  A(clock(65400) === '1:05' && clock(59600) === '1:00', 'clock: how a time is written')
  Date.now = real
}
console.log(`${N} checks, ${bad.size} bad`)
if (bad.size) { console.log([...bad].slice(0, 20).join('\n')); process.exit(1) }
