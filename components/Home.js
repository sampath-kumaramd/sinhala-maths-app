import { LEVELS, average, clock, dueIn, isNew, nextDue, nextSkill, reviewList } from '../lib/engine'
import { STATUS } from './parts'
import Install from './Install'

const COURSES = [['fund', 'මූලික ගණිතය'], ['quad', 'වර්ගජ සමීකරණ'], ['exam', 'විභාග පුහුණුව']]

export default function Home({ S, C, act, ready }) {
  const P = S.p[S.ch], nx = nextSkill(S), due = dueIn(S), none = isNew(S), wait = nextDue(S), begun = S.sol > 0 || !none
  const done = P.reduce((a, k) => a + Math.min(k.lv, 3), 0), all = P.length * 3
  const [say, label, go] = none ? ['ඔබට දැනටමත් පුළුවන් දේ බලන්න ප්‍රශ්න 6ක් කරමු. නැත්නම් පහළින් කැමති පාඩමක් තෝරන්න.', 'කෙටි පරීක්ෂාව පටන් ගන්න', () => act('diag')]
    : due ? [`ඉගෙන ගත් දේ අමතක වෙන්න කලින් ප්‍රශ්න ${reviewList(S).length}ක් කරමු.`, 'පුනරීක්ෂණය කරමු', () => act('review')]
    : nx < 0 ? ['මේ පාඨමාලාවේ පාඩම් සියල්ල ඉවරයි!', 'මිශ්‍ර පුහුණුව', () => act('review')]
    : [`ඊළඟ පාඩම: ${C.SKILLS[nx].name}`, P[nx].lv || P[nx].st === 'learn' ? 'දිගටම කරමු' : 'පාඩම පටන් ගන්න', () => act('learn', nx)]

  return <>
    <header className="w head"><h1>ගණිත පියවර</h1>
      <nav aria-label="පාඨමාලාව තෝරන්න">{COURSES.map(([id, name]) => <button key={id} disabled={!ready} aria-pressed={S.ch === id} onClick={() => act('course', id)}>{name}{S.ch !== id && dueIn(S, id) ? ` (${dueIn(S, id)})` : ''}</button>)}</nav></header>
    <main className="w">
      <section className="next">
        <div className="bar" role="img" aria-label={`මට්ටම් ${all}න් ${done}ක් ඉවරයි`}><i style={{ transform: `scaleX(${done / all})` }} /></div>
        <p>{say}</p><button className="go" disabled={!ready} onClick={go}>{label}</button>
      </section>
      <ol className="path">{C.SKILLS.map((sk, i) => { const k = P[i], lv = Math.min(k.lv, 3), av = average(k), full = /ok|strong/.test(k.st)
        return <li key={i} className={(full ? 'full ' : '') + (i === nx && !none ? 'now ' : '') + k.st}><button disabled={!ready} onClick={() => act('learn', i)}>
          <span className="num">{full ? '✓' : i + 1}</span>
          <span><b>{sk.name}</b><small>{STATUS[k.st]}{av != null && <> · ප්‍රශ්නයකට {clock(av)}</>}</small>
            <span className="lv" role="img" aria-label={`මට්ටම් 3න් ${lv}ක් ඉවරයි`}>{LEVELS.map((l, j) => <i key={l} className={j < lv ? 'f' : ''} />)}</span></span></button></li> })}</ol>
      {wait > 0 && <p className="note">ඊළඟ පුනරීක්ෂණය: {wait === 1 ? 'හෙට' : `තව දින ${wait}කින්`}</p>}
      <Install />
      <p className="note">ඔබේ ප්‍රගතිය සහ ගත වූ කාලය මේ දුරකථනයේ පමණක් තබා ගන්නවා. කාටවත් යවන්නේ නැහැ.</p>
      {begun && (S.ask ? <><p>පාඨමාලා සියල්ලේම ප්‍රගතිය මකන්නද?</p><div className="row"><button className="sec" onClick={() => act('wipe')}>ඔව්, මකන්න</button><button className="sec" onClick={() => act('ask', 0)}>නැහැ</button></div></>
        : <button className="sec" onClick={() => act('ask', 1)}>මුල සිට පටන් ගන්න</button>)}
    </main>
  </>
}
