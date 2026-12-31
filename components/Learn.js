import { LEVELS } from '../lib/engine'
import { Fig, Maths, Table, Text, Top, Work, useShow } from './parts'

// One thing at a time: the idea first, then the worked example, one step per tap.
export default function Learn({ S, C, act }) {
  const k = C.SKILLS[S.i], q = C.build(k.ex[S.lv]), mine = S.p[S.ch][S.i], n = q.steps.length, end = S.step >= n
  useShow([S.step])
  return <>
    <Top act={act} bar={[S.step + 1, n + 1]} />
    <main className="w">
      <h2>{k.name}</h2>
      {S.step === 0 ? <>
        <Text as="p" className="idea" t={k.idea} />
        {mine.lv > 0 && <><p className="note">මට්ටම තෝරන්න</p><div className="levels" role="group" aria-label="මට්ටම තෝරන්න">{LEVELS.map((l, i) => <button key={l} aria-pressed={S.lv === i} onClick={() => act('level', i)}>{l}{mine.lv > i && ' ✓'}</button>)}</div></>}
      </> : <>
        <p className="note">උදාහරණය: {LEVELS[S.lv]}</p>
        <div className="paper">{q.ask && <Text as="p" t={q.ask} />}{q.show && <Maths as="div" className="m q" t={q.show} />}{q.tab && <Table rows={q.tab} />}</div>
        {q.fig && <Fig svg={q.fig} />}
        <Work steps={q.steps.slice(0, S.step)} />
      </>}
    </main>
    <div className="dock"><div className="w row">
      {!end && mine.lv > 0 && <button className="sec" onClick={() => act('practise')}>ප්‍රශ්න වලට</button>}
      {end ? <button className="go" onClick={() => act('practise')}>ප්‍රශ්න කරමු</button>
        : <button className="go" onClick={() => act('step')}>{S.step ? 'ඊළඟ පියවර' : 'උදාහරණයක් බලමු'}</button>}
    </div></div>
  </>
}
