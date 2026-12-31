import { useEffect, useState } from 'react'
import { LEVELS, NEED, spent } from '../lib/engine'
import { Clock, Fig, Maths, Table, Text, Top, Work, useShow } from './parts'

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

// Counts up beside the progress bar. The time itself is kept in lib/engine.js; this only redraws it once a second.
function Timer({ c }) {
  const [, tick] = useState(0)
  useEffect(() => { if (!c.on) return; const id = setInterval(() => tick(n => n + 1), 1000); return () => clearInterval(id) }, [c.on])
  return <Clock ms={spent(c)} />
}

export default function Quiz({ S, C, act }) {
  const s = S.se, q = C.build(s.q), k = C.SKILLS[s.q.s], solo = s.mode === 'solo'
  useShow([s.hint, s.tries, s.done])
  useEffect(() => { // time away from the app does not count
    const f = () => act(document.hidden ? 'pause' : 'resume')
    document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f)
  }, [act])
  useEffect(() => { // keyboards on computers
    const down = e => { if (e.ctrlKey || e.metaKey || e.altKey) return
      const other = e.target.closest?.('button:not(.slot):not(.key)')
      if (e.key === 'Enter' && !other) { e.preventDefault(); act(s.done ? 'next' : 'check') }
      else if (!s.done) { const c = /^\d$/.test(e.key) ? e.key : e.key === 'Backspace' ? '⌫' : e.key === '-' ? '−' : e.key === '+' ? '+' : ''
        if (c) { e.preventDefault(); act('key', c) }
        else if (/^Arrow(Left|Right)$/.test(e.key)) act('slot', (s.cur + (e.key === 'ArrowRight' ? 1 : s.val.length - 1)) % s.val.length) } }
    addEventListener('keydown', down); return () => removeEventListener('keydown', down)
  })
  const bar = solo ? [s.clean, NEED] : s.list ? [s.i + (s.done ? 1 : 0), s.list.length] : null
  return <>
    <Top act={act} bar={bar}><Timer c={s.clock} /></Top>
    <main className="w">
      <p className="note">{solo ? `${k.name}: ${LEVELS[s.lv]}` : TITLE[s.mode] + (s.mode === 'gap' ? ': ' + k.name : '')}</p>
      <Text as="p" t={q.ask} />
      <div className="paper">{q.show && <Maths as="div" className="m q" t={q.show} />}{q.tab && <Table rows={q.tab} />}{q.tpl.map((l, i) => <Line key={i} t={l} s={s} act={act} />)}</div>
      <div aria-live="polite">
        {!s.done && s.hint > 0 && <div className="fb"><b>ඉඟිය</b>{q.hints.slice(0, s.hint).map(h => <Text as="p" key={h} t={h} />)}</div>}
        {!s.done && s.msg && <div className="fb bad"><b>තව ටිකයි</b><Text as="p" t={s.msg} /></div>}
      </div>
      {s.done === 'fail' && <>{q.fig && <Fig svg={q.fig} />}<Work steps={q.steps} />
        {solo && s.run >= 2 && k.pre !== null && <div className="fb"><p>මේ පාඩමට පදනම වන්නේ “{C.SKILLS[k.pre].name}”. එය මතක් කර ගත්තොත් මෙය ලේසි වෙයි.</p><button className="sec" onClick={() => act('learn', k.pre)}>ඒ පාඩම බලන්න</button></div>}</>}
    </main>
    <div className={'dock ' + (s.done || '')}><div className="w">{s.done ? <>
      <div className="res" role="status"><b>{s.done === 'ok' ? 'හරි!' : 'පියවරෙන් පියවර බලමු'}</b><p>{s.done === 'fail' ? 'ඉහළ විසඳුම බලා ඉදිරියට යන්න.' : s.mode === 'gap' ? 'දැන් ඔබම එකක් කර බලමු.' : s.isClean ? 'උදව් නැතිව, පළමු වතාවේම විසඳුවා.' : 'උත්සාහය අත් නොහැර විසඳුවා.'}</p></div>
      <button className="go" onClick={() => act('next')}>ඉදිරියට</button></> : <>
      <div className="row">{s.mode === 'diag' ? <button className="sec" onClick={() => act('skip')}>දන්නේ නැහැ</button> : <button className="sec" onClick={() => act('hint')}>{s.hint < 2 ? 'ඉඟියක්' : 'විසඳුම'}</button>}
        <button className="go" onClick={() => act('check')}>{s.mode === 'diag' ? 'ඊළඟ' : 'පරීක්ෂා කරන්න'}</button></div>
      <div className="keys">{[...'12345+⌫67890−'].map(c => <button key={c} className={'key' + (c === '⌫' ? ' del' : /[+−]/.test(c) ? ' sign' : '')} aria-label={{ '⌫': 'මකන්න', '+': 'ධන ලකුණ', '−': 'ඍණ ලකුණ' }[c] || c} onClick={() => act('key', c)}>{c}</button>)}</div></>}
    </div></div>
  </>
}
