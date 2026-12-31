import { useEffect } from 'react'
import { LEVELS, NEED } from '../lib/engine'
import { Art, Maths, Say, Scene, Text, Top, Work } from './parts'

const TITLE = { diag: 'පරීක්ෂාව', gap: 'හිස්තැන් පුරවන්න', review: 'මිශ්‍ර පුනරීක්ෂණය' }

function Slot({ s, i, signed, act }) {
  const v = s.val[i] ?? '', bare = v.replace(/^[+−]/, ''), shown = v === '' ? '' : signed ? (v[0] === '−' ? '− ' : '+ ') + bare : v
  return <button className={`slot ${!s.done && s.cur === i ? 'cur' : ''} ${s.mark ? (s.mark[i] ? 'good' : 'bad') : ''}`} aria-label={`පිළිතුරු කොටුව ${i + 1}: ${shown || 'හිස්'}`} onClick={() => act('slot', i)}>{shown || <span className="ph">{signed ? '±' : '?'}</span>}</button>
}
// One line of a question: text, `maths`, answer boxes {0} {+0} and fractions with boxes {0}⁄{1}
function Line({ t, s, act }) {
  const box = m => <Slot s={s} i={+m.at(-2)} signed={m[1] === '+'} act={act} />
  return <div>{t.split('`').map((part, i) => i % 2 === 0 ? part : <span key={i} className="m">{part.split(/((?:\{\d\}|\d+)⁄(?:\{\d\}|\d+)|\{\+?\d\})/).map((m, j) => {
    if (m.includes('⁄') && m.includes('{')) { const [a, b] = m.split('⁄'); return <span key={j} className="fr in"><span>{a[0] === '{' ? box(a) : a}</span><span>{b[0] === '{' ? box(b) : b}</span></span> }
    return m[0] === '{' ? <span key={j}>{box(m)}</span> : <Maths key={j} t={m} className="" /> })}</span>)}</div>
}

export default function Quiz({ S, C, t, act }) {
  const s = S.se, q = C.build(s.q), k = C.SKILLS[s.q.s], solo = s.mode === 'solo'
  useEffect(() => { // bring new feedback into view above the keypad
    const f = [...document.querySelectorAll('.fb,.work li:last-child')].pop(); if (!f) return
    const d = document.querySelector('.dock').offsetHeight, r = f.getBoundingClientRect()
    if (r.bottom > innerHeight - d) scrollBy({ top: Math.min(r.bottom - innerHeight + d + 16, r.top - 60) })
  }, [s.hint, s.tries, s.done])
  useEffect(() => { // keyboards on computers
    const down = e => { if (e.ctrlKey || e.metaKey || e.altKey) return
      const other = e.target.closest?.('button:not(.slot):not(.key)')
      if (e.key === 'Enter' && !other) { e.preventDefault(); act(s.done ? 'next' : 'check') }
      else if (!s.done) { const c = /^\d$/.test(e.key) ? e.key : e.key === 'Backspace' ? '⌫' : e.key === '-' ? '−' : e.key === '+' ? '+' : ''
        if (c) { e.preventDefault(); act('key', c) }
        else if (/^Arrow(Left|Right)$/.test(e.key)) act('slot', (s.cur + (e.key === 'ArrowRight' ? 1 : s.val.length - 1)) % s.val.length) } }
    addEventListener('keydown', down); return () => removeEventListener('keydown', down)
  })
  const dots = solo ? [s.clean, NEED] : s.list ? [s.i + (s.done ? 1 : 0), s.list.length] : null
  return <>
    <div className="quiz"><Top act={act} dots={dots} title={solo ? `${LEVELS[s.lv]}: ${k.name}` : TITLE[s.mode] + (s.mode === 'gap' ? ': ' + k.name : '')} /><Scene S={S} t={t} i={s.q.s} joy={s.done === 'ok'} /></div>
    <main className="w">
      <Text as="p" t={q.ask} />
      <div className="paper">{q.show && <Maths as="div" className="m q" t={q.show} />}{q.tpl.map((l, i) => <Line key={i} t={l} s={s} act={act} />)}</div>
      <div aria-live="polite">
        {!s.done && s.hint > 0 && <Say className="fb"><b>ඉඟිය</b>{q.hints.slice(0, s.hint).map(h => <Text as="p" key={h} t={h} />)}</Say>}
        {s.done === 'ok' ? <Say mood="yes" className="fb good"><b>හරි!</b>{s.mode === 'gap' ? 'දැන් ඔබම එකක් කර බලමු.' : s.isClean ? 'උදව් නැතිව, පළමු වතාවේම විසඳුවා. අඹ ගහට තව ගෙඩියක්!' : 'උත්සාහය අත් නොහැර විසඳුවා. අඹ ගහට තව ගෙඩියක්!'}</Say>
          : s.done === 'fail' ? <Say className="fb"><b>අපි එකට පියවරෙන් පියවර බලමු</b></Say>
          : s.msg && <Say mood="no" className="fb bad"><b>තව ටිකයි</b><Text t={s.msg} /></Say>}
      </div>
      {s.done === 'fail' && <>{q.fig && <Art className="fig" svg={q.fig} />}<Work steps={q.steps} />
        {solo && s.run >= 2 && k.pre !== null && <div className="fb"><p>මේ පාඩමට පදනම වන්නේ “{C.SKILLS[k.pre].name}”. එය මතක් කර ගත්තොත් මෙය ලේසි වෙයි.</p><button className="sec" onClick={() => act('learn', k.pre)}>ඒ පාඩම බලන්න</button></div>}</>}
    </main>
    <div className="dock"><div className="w">{s.done ? <button className="go" onClick={() => act('next')}>ඉදිරියට</button> : <>
      <div className="row">{s.mode === 'diag' ? <button className="sec" onClick={() => act('skip')}>දන්නේ නැහැ</button> : <button className="sec" onClick={() => act('hint')}>{s.hint < 2 ? 'ඉඟියක්' : 'විසඳුම'}</button>}
        <button className="go" onClick={() => act('check')}>{s.mode === 'diag' ? 'ඊළඟ' : 'පරීක්ෂා කරන්න'}</button></div>
      <div className="keys">{[...'12345+⌫67890−'].map(c => <button key={c} className={'key' + (c === '⌫' ? ' del' : /[+−]/.test(c) ? ' sign' : '')} aria-label={{ '⌫': 'මකන්න', '+': 'ධන ලකුණ', '−': 'ඍණ ලකුණ' }[c] || c} onClick={() => act('key', c)}>{c}</button>)}</div></>}
    </div></div>
  </>
}
