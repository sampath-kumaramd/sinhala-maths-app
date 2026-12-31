import { LEVELS, NEED, average, clock, nextSkill } from '../lib/engine'
import { Clock, Text, Top } from './parts'

const HOW = { clean: ['✓', 'හරි'], ok: ['✓', 'උදව් ඇතිව හරි'], no: ['↻', 'නැවත බලමු'] }

// How long each question of this round took. Only the student sees it.
const Times = ({ list, C, names }) => <section><h3>එක් එක් ප්‍රශ්නයට ගත වූ කාලය</h3>
  <ol className="times">{list.map((x, i) => <li key={i} className={x.how}><i aria-hidden="true">{HOW[x.how][0]}</i><span>{names ? C.SKILLS[x.s].name : x.gap ? 'හිස්තැන් පිරවීම' : `ප්‍රශ්නය ${i + 1 - list.filter(y => y.gap).length}`}<small>{HOW[x.how][1]}</small></span><Clock ms={x.ms} /></li>)}</ol>
  <p className="sum"><b>මුළු කාලය</b><Clock ms={list.reduce((a, x) => a + x.ms, 0)} /></p></section>

export default function Done({ S, C, act }) {
  const e = S.end, nx = nextSkill(S), good = e.res.filter(Boolean).length, times = e.times || []
  let head, body, main = nx < 0 ? null : ['ඊළඟ පාඩමට', nx]
  if (e.mode === 'diag') {
    head = `ප්‍රශ්න ${e.res.length}න් ${good}ක් හරි`
    body = <>{nx < 0 ? <p>දැන් මිශ්‍ර පුහුණුවෙන් මේ දැනුම තහවුරු කරමු.</p> : <p>පටන් ගන්න හොඳම පාඩම: <b>{C.SKILLS[nx].name}</b></p>}
      <p className="note">එක් පාඩමකට එක ප්‍රශ්නයයි තිබුණේ. ඒ නිසා මෙය අනුමානයක්. පුහුණු වෙද්දී මෙය නිවැරදි වෙනවා.</p></>
    if (main) main[0] = 'පාඩම පටන් ගන්න'
  } else if (e.mode === 'solo') {
    const k = C.SKILLS[e.i], last = e.lv === 2, av = average(S.p[S.ch][e.i], e.lv)
    if (e.pass) {
      head = `${LEVELS[e.lv]} මට්ටම ඉවරයි!`
      body = <><p>{k.name}: උදව් නැතිව ප්‍රශ්න {NEED}ක් විසඳුවා. {last ? 'මතකය තහවුරු කරන්න හෙට මෙය නැවත අහනවා.' : 'ඊළඟ මට්ටමේ ප්‍රශ්න ටිකක් අමාරුයි, ඒත් ඔබට පුළුවන්.'}</p>
        <h3>දැන් ඔබට පුළුවන්</h3><ul className="can">{k.can.slice(0, e.lv + 1).map(c => <li key={c}><Text t={c} /></li>)}</ul></>
      if (!last) main = [`${LEVELS[e.lv + 1]} මට්ටමට යමු`, e.i, true]
    } else { head = 'අදට මේ ටික ඇති'; body = <p>අමාරු දේ පුහුණු වෙන එකත් දියුණුවක්. උදාහරණය නැවත බලා හෙට ආයෙත් උත්සාහ කරන්න.</p>; main = ['උදාහරණය බලන්න', e.i] }
    if (av != null) body = <>{body}<p className="note">මේ මට්ටමේදී ඔබ විසඳූ ප්‍රශ්නයකට සාමාන්‍යයෙන් {clock(av)}ක් ගත වෙනවා. වේගයට වඩා වටින්නේ තේරුම් ගැනීමයි.</p></>
  } else {
    const weak = [...new Set(e.list.filter((_, i) => !e.res[i]))]
    head = `ප්‍රශ්න ${e.res.length}න් ${good}ක් උදව් නැතිව හරි`
    body = weak.length ? <><p>නැවත බලන්න හොඳ පාඩම්:</p>{weak.map(i => <button key={i} className="sec" onClick={() => act('learn', i)}>{C.SKILLS[i].name}</button>)}</> : <p>හොඳ මතකයක්! ඊළඟ වතාවේ මේවා අහන්නේ තව දින කිහිපයකින්.</p>
  }
  return <>
    <Top act={act} bar={[1, 1]} />
    <main className="w"><h2>{head}</h2>{body}{times.length > 0 && <Times list={times} C={C} names={e.mode !== 'solo'} />}</main>
    <div className="dock"><div className="w row"><button className={main ? 'sec' : 'go'} onClick={() => act('home')}>පාඩම්</button>
      {main && <button className="go" onClick={() => main[2] ? act('harder') : act('learn', main[1])}>{main[0]}</button>}</div></div>
  </>
}
