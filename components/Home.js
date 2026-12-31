import { LEVELS, average, clock, dueIn, isNew, nextDue, nextSkill, reviewList } from '../lib/engine'
import { Logo, STATUS } from './parts'

const SECTIONS = [['base', 'මූලික පාඩම්', '6–9 ශ්‍රේණි'], ['g10', '10 ශ්‍රේණිය'], ['g11', '11 ශ්‍රේණිය', 'ළඟදීම']]
const SOON = ['වැල් පොලිය සහ කොටස්', 'ගුණෝත්තර ශ්‍රේඪි', 'ත්‍රිකෝණමිතිය', 'න්‍යාස']

const Soon = ({ act }) => <><section className="next"><h2>ළඟදීම</h2><p>11 ශ්‍රේණියේ පාඩම් තවම හදනවා. එතෙක් මූලික පාඩම් සහ 10 ශ්‍රේණියේ පාඩම් පුහුණු වෙන්න.</p><button className="go" onClick={() => act('section', 'g10')}>10 ශ්‍රේණියේ පාඩම්</button></section>
  <ol className="path soon">{SOON.map((t, i) => <li key={t}><div><span className="num">{i + 1}</span><span><b>{t}</b><small>ළඟදීම</small></span></div></li>)}</ol></>

export default function Home({ S, C, act, ready }) {
  const P = S.p[S.ch], nx = nextSkill(S), due = dueIn(S), none = isNew(S), wait = nextDue(S), begun = Object.values(S.p).flat().some(k => k.st !== 'new')
  const done = P.reduce((a, k) => a + Math.min(k.lv, 3), 0), all = P.length * 3, open = S.soon ? 'g11' : S.ch
  const [say, label, go] = none ? [`ඔබට දැනටමත් පුළුවන් දේ බලන්න ප්‍රශ්න ${C.TEST.length}ක් කරමු. නැත්නම් පහළින් කැමති පාඩමක් තෝරන්න.`, 'කෙටි පරීක්ෂාව පටන් ගන්න', () => act('diag')]
    : due ? [`ඉගෙන ගත් දේ අමතක වෙන්න කලින් ප්‍රශ්න ${reviewList(S).length}ක් කරමු.`, 'පුනරීක්ෂණය කරමු', () => act('review')]
    : nx < 0 ? ['මේ කොටසේ පාඩම් සියල්ල ඉවරයි!', 'මිශ්‍ර පුහුණුව', () => act('review')]
    : [`ඊළඟ පාඩම: ${C.SKILLS[nx].name}`, P[nx].lv || P[nx].st === 'learn' ? 'දිගටම කරමු' : 'පාඩම පටන් ගන්න', () => act('learn', nx)]

  return <>
    <header className="w head"><div className="who"><Logo size={36} /><h1>ගණිත පියවර</h1>
      <button className="me" aria-label={`${S.name}, ${S.grade} ශ්‍රේණිය. වෙනස් කරන්න`} onClick={() => act('edit')}><b>{S.name}</b><small>{S.grade} ශ්‍රේණිය</small></button></div>
      <nav aria-label="කොටස තෝරන්න">{SECTIONS.map(([id, name, sub]) => <button key={id} disabled={!ready} aria-pressed={open === id} onClick={() => act('section', id)}><b>{name}</b><small>{S.p[id] && open !== id && dueIn(S, id) ? `පුනරීක්ෂණ ${dueIn(S, id)}` : sub || `පාඩම් ${S.p[id].length}`}</small></button>)}</nav></header>
    <main className="w">{S.soon ? <Soon act={act} /> : <>
      <section className="next">
        <div className="bar" role="img" aria-label={`මට්ටම් ${all}න් ${done}ක් ඉවරයි`}><i style={{ transform: `scaleX(${done / all})` }} /></div>
        <p>{say}</p><button className="go" disabled={!ready} onClick={go}>{label}</button>
      </section>
      <ol className="path">{C.SKILLS.map((sk, i) => { const k = P[i], lv = Math.min(k.lv, 3), av = average(k), full = /ok|strong/.test(k.st)
        return <li key={i} className={(full ? 'full ' : '') + (i === nx && !none ? 'now ' : '') + k.st}><button disabled={!ready} onClick={() => act('learn', i)}>
          <span className="num">{full ? '✓' : i + 1}</span>
          <span><b>{sk.name}</b><small>{STATUS[k.st]}{av != null && <> · ප්‍රශ්නයකට {clock(av)}</>}</small>
            <span className="lv" role="img" aria-label={`මට්ටම් 3න් ${lv}ක් ඉවරයි`}>{LEVELS.map((l, j) => <i key={l} className={j < lv ? 'f' : ''} />)}</span></span></button></li> })}</ol>
      {wait > 0 && <p className="note">ඊළඟ පුනරීක්ෂණය: {wait === 1 ? 'හෙට' : `තව දින ${wait}කින්`}</p>}</>}
      <p className="note">ඔබේ නම, ශ්‍රේණිය, ප්‍රගතිය සහ ගත වූ කාලය මේ දුරකථනයේ පමණක් තබා ගන්නවා. කාටවත් යවන්නේ නැහැ.</p>
      {begun && (S.ask ? <><p>පාඩම් සියල්ලේම ප්‍රගතිය මකන්නද?</p><div className="row"><button className="sec" onClick={() => act('wipe')}>ඔව්, මකන්න</button><button className="sec" onClick={() => act('ask', 0)}>නැහැ</button></div></>
        : <button className="sec" onClick={() => act('ask', 1)}>මුල සිට පටන් ගන්න</button>)}
    </main>
  </>
}
