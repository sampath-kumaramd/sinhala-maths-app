import { PLACES } from '../lib/art'
import { LEVELS } from '../lib/engine'
import { Art, Maths, Say, Scene, Text, Top, Work } from './parts'

export default function Learn({ S, C, t, act }) {
  const k = C.SKILLS[S.i], q = C.build(k.ex[S.lv]), mine = S.p[S.ch][S.i], end = S.step >= q.steps.length
  return <>
    <Top title={`${PLACES[S.ch][S.i].n}: ${k.name}`} act={act} /><Scene S={S} t={t} i={S.i} />
    <main className="w">
      <Say><Text t={k.idea} /></Say>
      <div className="levels" role="group" aria-label="මට්ටම තෝරන්න">{LEVELS.map((l, i) => <button key={l} className={(S.lv === i ? 'now' : '') + (mine.lv > i ? ' full' : '')} aria-pressed={S.lv === i} onClick={() => act('level', i)}>{l}<small>{mine.lv > i ? '★ ඉවරයි' : '☆'}</small></button>)}</div>
      <h2>උදාහරණය</h2>
      <div className="paper">{q.ask && <Text as="div" t={q.ask} style={{ fontSize: 17, lineHeight: 1.6 }} />}{q.show && <Maths as="div" className="m q" t={q.show} />}</div>
      {q.fig && <Art className="fig" svg={q.fig} />}
      <Work steps={q.steps.slice(0, S.step)} />
    </main>
    <div className="dock"><div className="w row">
      {!end && mine.lv > 0 && <button className="sec" onClick={() => act('practise')}>ප්‍රශ්න වලට</button>}
      {end ? <button className="go" onClick={() => act('practise')}>{S.lv === 0 && mine.lv === 0 ? 'දැන් එකට කරමු' : `${LEVELS[S.lv]} ප්‍රශ්න කරමු`}</button>
        : <button className="go" onClick={() => act('step')}>{S.step ? 'ඊළඟ පියවර' : 'පළමු පියවර බලන්න'}</button>}
    </div></div>
  </>
}
