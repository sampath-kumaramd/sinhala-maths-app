import { PLACES } from '../lib/art'
import { LEVELS, NEED, nextSkill } from '../lib/engine'
import { Lessons, Scene, Text, Top } from './parts'

export default function Done({ S, C, t, act }) {
  const e = S.end, places = PLACES[S.ch], nx = nextSkill(S), good = e.res.filter(Boolean).length, list = only => <Lessons {...{ S, C, act, places, only }} />
  let at = nx < 0 ? 5 : nx, joy = true, head, body, main = nx < 0 ? null : [places[nx].n + ' වෙත යමු', nx]
  if (e.mode === 'diag') {
    joy = false; head = good === 6 ? 'මුළු ගමම පණ ගැහුවා!' : good ? `ගමේ තැන් ${good}ක් දැනටමත් පණ ගැහුවා!` : 'ගම ඔබ එනකම් බලාගෙන ඉන්නවා'
    body = <>{nx < 0 ? <p>දැන් මිශ්‍ර පුහුණුවෙන් මේ දැනුම තහවුරු කරමු.</p> : <p>පටන් ගන්න හොඳම තැන <b>{places[nx].n}</b>. පාඩම: {C.SKILLS[nx].name}.</p>}
      {list([0, 1, 2, 3, 4, 5])}<p className="note">එක් පාඩමකට එක ප්‍රශ්නයයි තිබුණේ. ඒ නිසා මෙය අනුමානයක්. පුහුණු වෙද්දී මෙය නිවැරදි වෙනවා.</p></>
  } else if (e.mode === 'solo') {
    const k = C.SKILLS[e.i], last = e.lv === 2; at = e.i; joy = e.pass
    if (e.pass) {
      head = e.first ? places[e.i].up : last ? 'අභියෝගයත් ජය ගත්තා!' : `${LEVELS[e.lv]} මට්ටම ඉවරයි!`
      body = <><div className="levels">{LEVELS.map((l, i) => <div key={l} className={S.p[S.ch][e.i].lv > i ? 'now' : ''}>{l}<small>{S.p[S.ch][e.i].lv > i ? '★' : '☆'}</small></div>)}</div>
        <p>උදව් නැතිව ප්‍රශ්න {NEED}ක් විසඳුවා. {last ? 'මතකය තහවුරු කරන්න හෙට මෙය නැවත අහනවා.' : 'ඊළඟ මට්ටමේ ප්‍රශ්න ටිකක් අමාරුයි, ඒත් ඔබට පුළුවන්.'}</p>
        <h2>දැන් ඔබට පුළුවන්</h2><ul className="can">{k.can.slice(0, e.lv + 1).map(c => <li key={c}><Text t={c} /></li>)}</ul></>
      if (!last) main = [`${LEVELS[e.lv + 1]} මට්ටමට යමු`, e.i, true]
    } else { head = 'අදට මේ ටික ඇති'; body = <p>අමාරු දේ පුහුණු වෙන එකත් දියුණුවක්. උදාහරණය නැවත බලා හෙට ආයෙත් උත්සාහ කරන්න.</p>; main = ['උදාහරණය බලන්න', e.i] }
  } else {
    const weak = [...new Set(e.list.filter((_, i) => !e.res[i]))]; at = e.list[0]
    head = `ප්‍රශ්න ${e.res.length}න් ${good}ක් උදව් නැතිව හරි`
    body = weak.length ? <><p>නැවත බලන්න හොඳ පාඩම්:</p>{list(weak)}</> : <p>හොඳ මතකයක්! ඊළඟ වතාවේ මේවා අහන්නේ තව දින කිහිපයකින්.</p>
  }
  return <>
    <Top title="ප්‍රතිඵලය" act={act} /><Scene S={S} t={t} i={at} tall joy={joy} />
    <main className="w"><h2>{head}</h2>{body}</main>
    <div className="dock"><div className="w row"><button className={main ? 'sec' : 'go'} onClick={() => act('home')}>ගමට යන්න</button>
      {main && <button className="go" onClick={() => main[2] ? act('harder') : act('learn', main[1])}>{main[0]}</button>}</div></div>
  </>
}
