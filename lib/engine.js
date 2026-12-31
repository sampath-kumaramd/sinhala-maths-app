// How a student moves through the app. No page code here: act() changes the saved state, components only draw it.
import { n, check } from './maths.js'

export const NEED = 4                       // clean answers (first try, no hint) to finish a level
const MAX = 10                              // a level stops after this many questions
const GAPDAYS = [1, 3, 7, 14, 30]           // days until a finished lesson comes back
export const LEVELS = ['පහසු', 'මධ්‍යම', 'අභියෝග']
const KEY = 'ganitha-gama-2', OLD = 'ganitha-piyawara-1'

const blank = () => Array.from({ length: 6 }, () => ({ st: 'new', lv: 0, box: 0, due: 0 }))
export const fresh = () => ({ v: 'home', ch: 'fund', p: { fund: blank(), quad: blank(), exam: blank() }, sol: 0, se: null })
export const day = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) }

export function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY))
    if (s?.p?.fund?.length === 6 && s.p.quad?.length === 6) return { ...s, p: { ...s.p, exam: s.p.exam?.length === 6 ? s.p.exam : blank() }, v: 'home', se: null, ask: 0 } // exam came later, so old progress may not have it
    const o = JSON.parse(localStorage.getItem(OLD))   // progress from the first, single-file app
    if (o?.sk?.length === 6) return { ...fresh(), look: o.look, nick: o.nick, sol: o.sol || 0, p: { fund: blank(), exam: blank(), quad: o.sk.map(k => ({ ...k, lv: k.st === 'strong' ? 3 : 0 })) } }
  } catch {}
  return fresh()
}
export const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch {} }

const known = s => s.p[s.ch].map((_, i) => i).filter(i => /ok|strong/.test(s.p[s.ch][i].st))
export const dueIn = (s, ch = s.ch) => s.p[ch].filter(k => /ok|strong/.test(k.st) && k.due <= day()).length
export const nextDue = s => { const k = known(s); return k.length ? Math.min(...k.map(i => s.p[s.ch][i].due)) - day() : null }
export const nextSkill = s => s.p[s.ch].findIndex(k => !/ok|strong/.test(k.st))
export const isNew = s => s.p[s.ch].every(k => k.st === 'new')
export function reviewList(s) {
  const k = known(s), l = k.filter(i => s.p[s.ch][i].due <= day())
  for (let i = 0; l.length < 6 && k.length; i++) l.push(k[i % k.length])
  return l.map((x, i) => [(i * 7 + 3) % l.length, x]).sort((a, b) => a[0] - b[0]).map(a => a[1])
}

// The clock on a question counts up and never limits anyone. It stops while the app is in the background.
// c = { ms: counted so far, on: when it last started, 0 while stopped }
export const spent = c => c.ms + (c.on ? Math.max(0, Date.now() - c.on) : 0)
const stop = c => { c.ms = spent(c); c.on = 0 }
export const clock = ms => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') }
// Average time of the questions a student solved in a lesson, at one level or at all of them. null when there are none yet.
export const average = (k, lv) => { const l = (k.tm || []).filter((x, i) => x && (lv == null || i === lv)), n = l.reduce((a, x) => a + x[0], 0); return n ? l.reduce((a, x) => a + x[1], 0) / n : null }

const num = v => /^[+−]?$/.test(v) ? null : +v.replace('−', '-')

// C is the chapter (fundamentals.js, quadratics.js or exam.js). Returns a new state.
export function act(state, C, a, i) {
  const S = JSON.parse(JSON.stringify(state)), P = S.p[S.ch], se = () => S.se
  const ask = q => Object.assign(S.se, { q, val: C.build(q).ans.map(() => ''), cur: 0, tries: 0, hint: 0, mark: null, done: null, msg: '', touched: 0, isClean: false, at: null, clock: { ms: 0, on: Date.now() } })
  const begin = (mode, o = {}) => { S.v = 'quiz'; S.se = { mode, i: 0, res: [], times: [], clean: 0, cnt: 0, run: 0, ...o } }
  const fresher = (s, lv) => { const l = JSON.stringify(S.se.q); let q; do q = C.gen(s, lv); while (JSON.stringify(q) === l); ask(q); S.se.at = lv }
  // how: 'clean' first try with no hint, 'ok' solved with help or a second try, 'no' not solved
  const note = how => { const s = S.se, ms = s.clock.ms; s.times.push({ s: s.q.s, how, ms, gap: s.mode === 'gap' })
    if (how !== 'no' && s.at != null) { const k = P[s.q.s], tm = k.tm || (k.tm = [0, 0, 0]), o = tm[s.at] || [0, 0]; tm[s.at] = [o[0] + 1, o[1] + ms] } }
  const finish = o => { const s = S.se; S.end = { mode: s.mode, res: s.res, times: s.times, list: s.list, i: s.q.s, ...o }; S.se = null; S.v = 'done' }
  const grade = (i, good) => { const k = P[i], t = day(); k.lit = 1 // lit is only used by the village version
    if (!good) { k.st = 'learn'; k.box = 0; k.due = t + 1; k.lv = Math.min(k.lv, 2) }
    else if (k.due <= t) { k.box = Math.min(k.box + 1, 4); k.due = t + GAPDAYS[k.box] } }
  const settle = ok => { const s = se(); stop(s.clock); if (ok && s.mode !== 'gap') S.sol++
    s.done = ok ? 'ok' : 'fail'; s.isClean = ok && !s.tries && !s.hint; note(s.isClean ? 'clean' : ok ? 'ok' : 'no')
    if (s.mode === 'solo') { s.cnt++; s.clean += s.isClean ? 1 : 0; s.run = ok ? 0 : s.run + 1 }
    if (s.mode === 'review') { if (!s.isClean || !s.list.slice(0, s.i).includes(s.list[s.i])) grade(s.list[s.i], s.isClean); s.res.push(s.isClean) }
    if (!ok) { const q = C.build(s.q); s.val = q.ans.map(n); s.mark = q.ans.map(() => true) } }
  const advance = () => { const s = se(); s.i++
    if (s.mode === 'diag') { if (s.i < C.TEST.length) return ask(C.TEST[s.i]); s.res.forEach((g, i) => P[i] = { ...P[i], st: g ? 'ok' : 'weak', lv: 0, box: 0, due: day() + 1 }); return finish() }
    if (s.mode === 'gap') { const k = s.q.s; begin('solo', { lv: 0, times: s.times }); return fresher(k, 0) }
    if (s.mode === 'review') return s.i < s.list.length ? fresher(s.list[s.i], 1 + s.i % 2) : finish()
    const k = P[s.q.s]
    if (s.clean >= NEED) { k.lit = 1; k.lv = Math.max(k.lv, s.lv + 1)
      if (k.lv >= 3) { k.st = 'strong'; if (k.due <= day()) k.due = day() + 1 }
      return finish({ pass: true, lv: s.lv }) }
    return s.cnt >= MAX ? finish({ pass: false, lv: s.lv }) : fresher(s.q.s, s.lv) }

  switch (a) {
    case 'home': S.v = 'home'; S.se = null; S.ask = 0; break
    case 'course': S.ch = i; S.v = 'home'; S.se = null; break
    case 'ask': S.ask = i; break
    case 'wipe': return { ...fresh(), look: S.look, nick: S.nick }
    case 'diag': begin('diag', { list: C.TEST.map((_, i) => i) }); ask(C.TEST[0]); break
    case 'review': { const list = reviewList(S); begin('review', { list }); fresher(list[0], 1); break }
    case 'learn': S.v = 'learn'; S.se = null; S.i = i; S.step = 0; S.lv = Math.min(P[i].lv, 2); break // step 0 is the idea, then the worked example
    case 'level': S.lv = i; S.step = 0; break
    case 'step': S.step++; break
    case 'practise': { const k = P[S.i]; if (!/ok|strong/.test(k.st)) k.st = 'learn'
      if (S.lv === 0 && k.lv === 0) { begin('gap'); ask({ s: S.i, t: 'gap' }) } else { begin('solo', { lv: S.lv }); fresher(S.i, S.lv) } break }
    case 'harder': S.v = 'learn'; S.i = S.end.i; S.lv = S.end.lv + 1; S.step = 1; break
    case 'slot': if (!se().done) { se().cur = i; se().touched = 0 } break
    case 'key': { const s = se(); if (s.done) break
      // touched: 0 = box just opened, 1 = typing, 2 = only the sign was changed. After 0 or 2 a digit starts a new number.
      let v = s.val[s.cur], sign = v.match(/^[+−]?/)[0]
      if (i === '+' || i === '−') { v = i + v.slice(sign.length); s.touched = s.touched === 1 ? 1 : 2 }
      else if (i === '⌫') { v = v.slice(0, -1); s.touched = 1 }
      else { if (s.touched !== 1) v = s.touched === 2 ? sign : ''
        if (v.replace(/^[+−]/, '').length < 4) v = v.replace(/^([+−]?)0$/, '$1') + i
        s.touched = 1 }
      s.val[s.cur] = v; s.mark = null; break }
    case 'hint': if (se().hint < 2) se().hint++; else settle(false); break
    case 'pause': if (S.se) stop(S.se.clock); break
    case 'resume': if (S.se && !S.se.done && !S.se.clock.on) S.se.clock.on = Date.now(); break
    case 'skip': stop(se().clock); note('no'); se().res.push(false); advance(); break
    case 'check': { const s = se(), v = s.val.map(num), e = v.indexOf(null); if (e >= 0) { s.cur = e; s.touched = 0; break }
      const q = C.build(s.q), r = check(q, v), ok = r.every(Boolean)
      if (s.mode === 'diag') { stop(s.clock); note(ok ? 'clean' : 'no'); s.res.push(ok); advance(); break }
      s.mark = r; s.touched = 0
      if (ok) settle(true); else if (++s.tries >= (s.mode === 'gap' ? 3 : 2)) settle(false); else { s.msg = q.why(v); s.cur = r.indexOf(false) } break }
    case 'next': advance(); break
  }
  return S
}
