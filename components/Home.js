import { useEffect, useRef } from 'react'
import { village, kid, bird, PLACES, DAILY } from '../lib/art'
import { alive, day, dueIn, isNew, nextDue, nextSkill, reviewList } from '../lib/engine'
import { Art, STATUS, Text, stars } from './parts'
import Install from './Install'

// Tilting the phone, scrolling or moving the mouse slides the near and far layers by different amounts.
// Nothing is saved or sent. iPhones ask permission for tilt, so there only scrolling moves the layers.
function useDepth() {
  const box = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let rest = null, x = 0, y = 0, frame = 0
    const lim = v => Math.max(-1, Math.min(1, v))
    const draw = () => { frame = frame || requestAnimationFrame(() => { frame = 0; const s = box.current?.style; if (!s) return
      s.setProperty('--tx', x.toFixed(2)); s.setProperty('--ty', lim(y + Math.min(scrollY, 300) / 300).toFixed(2)) }) }
    const tilt = e => { if (e.gamma == null) return
      rest = rest ? [rest[0] * .98 + e.gamma * .02, rest[1] * .98 + e.beta * .02] : [e.gamma, e.beta] // however the phone is held becomes the middle
      const nx = lim((e.gamma - rest[0]) / 18), ny = lim((e.beta - rest[1]) / 18)
      if (Math.abs(nx - x) + Math.abs(ny - y) > .04) { x = nx; y = ny; draw() } }
    const mouse = e => { if (e.pointerType === 'mouse') { x = lim(1 - 2 * e.clientX / innerWidth); y = lim(1 - 2 * e.clientY / innerHeight) / 2; draw() } }
    addEventListener('deviceorientation', tilt); addEventListener('pointermove', mouse); addEventListener('scroll', draw, { passive: true })
    return () => { cancelAnimationFrame(frame); removeEventListener('deviceorientation', tilt); removeEventListener('pointermove', mouse); removeEventListener('scroll', draw) }
  }, [])
  return box
}

const LOOKS = ['කොණ්ඩා කරල් දෙකක් ඇති ශිෂ්‍යාව', 'ශිෂ්‍යයා', 'හිස් වැස්මක් පැළඳි ශිෂ්‍යාව']
const HELLO = ['සුබ උදෑසනක්', 'සුබ දවසක්', 'සුබ සැන්දෑවක්', 'සුබ රාත්‍රියක්']
const ROADS = [['fund', 'මූලික ගණිතය'], ['quad', 'වර්ගජ සමීකරණ']]

export default function Home({ S, C, t, act, ready }) {
  const box = useDepth(), places = PLACES[S.ch], nx = nextSkill(S), due = dueIn(S), none = isNew(S), who = S.nick?.trim(), pick = ready && (S.look == null || S.edit)
  const live = places.map((_, i) => alive(S, i)), wait = nextDue(S), begun = S.sol > 0 || !isNew(S)
  const tip = S.tip ? DAILY[(day() + S.tip) % DAILY.length]
    : none ? (S.ch === 'fund' ? 'මම ගිරා. අපේ ගම නිහඬයි. ඔබ ඉගෙන ගන්න හැම පාඩමකින්ම තැනක් පණ ගැහෙනවා. මුලින් ප්‍රශ්න 6ක් කරමු!' : 'මේ ඉහළ ගම. මූලික ගණිතය හොඳට පුළුවන් නම් මෙතැන පටන් ගනිමු. මුලින් ප්‍රශ්න 6ක්!')
    : due ? `ඔබ එනකම් හිටියේ! ඉගෙන ගත් දේ අමතක වෙන්න කලින් ප්‍රශ්න ${reviewList(S).length}ක් කරමු.`
    : nx >= 0 ? `ඊළඟට ${places[nx].n} වෙත යමු. පාඩම: ${C.SKILLS[nx].name}.`
    : S.ch === 'fund' ? 'මුළු ගමම පණ ගැහුවා! දැන් ඉහළ ගමට යන්නත් පුළුවන්.' : 'මුළු ගමම පණ ගැහුවා! මිශ්‍ර ප්‍රශ්නවලින් අඹ ගහ තව ලොකු කරමු.'
  const [label, go] = !ready ? ['ගම සූදානම් වෙනවා…'] : none ? ['පටන් ගනිමු', () => act('diag')] : due || nx < 0 ? [due ? 'පුනරීක්ෂණය කරමු' : 'මිශ්‍ර පුහුණුව', () => act('review')] : [places[nx].n + ' වෙත යමු', () => act('learn', nx)]

  const scene = village({ ch: S.ch, live, now: nx < 0 ? 5 : nx, sol: S.sol, look: S.look, t })

  return <>
    <div className="world" ref={box}>
      <Art className="layer far" svg={scene.far} />
      <div className="layer land"><Art svg={scene.land} />
        {places.map((p, i) => { const k = S.p[S.ch][i]; return <button key={p.n} disabled={!ready} className={`pin ${live[i] ? 'on' : ''} ${k.st}`} style={{ left: p.x / 3.6 + '%', bottom: (640 - p.y - 17) / 6.4 + '%' }}
          aria-label={`${p.n}: ${p.s}. ${STATUS[k.st]}. තරු ${Math.min(k.lv, 3)}`} onClick={() => act('learn', i)}><span><b>{p.n}{k.lv > 0 && <small> {stars(k)}</small>}</b>{p.s}</span></button> })}
      </div>
      <Art className="layer near" svg={scene.near} />
      <div className="top">
        <div className={'hi ' + (t > 1 ? 'lt' : 'dk')}><div><h1>ගණිත ගම</h1><p>{HELLO[t]}{who ? ', ' + who : ''}!</p></div>
          {ready && !pick && <button className="me" onClick={() => act('edit')}>{who || 'මම'}</button>}</div>
        <nav className="roads" aria-label="ගම තෝරන්න">{ROADS.map(([id, name]) => <button key={id} disabled={!ready} className={S.ch === id ? 'now' : ''} aria-pressed={S.ch === id} onClick={() => act('village', id)}>{name}{S.ch !== id && dueIn(S, id) ? ` (${dueIn(S, id)})` : ''}</button>)}</nav>
      </div>
    </div>
    <section className="panel"><div className="w">{pick ? <>
      <h2>ගමේ ඔබ කවුද?</h2>
      <div className="looks">{LOOKS.map((a, i) => <button key={i} aria-label={a} aria-pressed={S.look === i} onClick={() => act('look', i)}><Art as="span" svg={`<svg viewBox="-30 -88 60 74" aria-hidden="true">${kid(i, '')}</svg>`} /></button>)}</div>
      <label>ඔබට කතා කරන නම (කැමති නම් පමණයි)<input id="nick" maxLength={16} autoComplete="off" value={S.nick || ''} onChange={e => act('nick', e.target.value)} /></label>
      <button className="go" onClick={() => act('enter')}>{S.edit && begun ? 'හරි' : 'ගමට යමු'}</button></> : <>
      <button className="say" disabled={!ready} aria-label="ගිරා: තව දෙයක් අහන්න" onClick={() => act('tip')}><Art as="span" svg={bird()} /><Text t={tip} /></button>
      <button className="go" disabled={!ready} onClick={go}>{label}</button></>}
    </div></section>
    <div className="w foot">
      {S.sol > 0 && <p>ඔබේ අඹ ගහට විසඳුම් {S.sol}ක් එකතු වී තිබෙනවා. මේ ගමේ තැන් 6න් {live.filter(Boolean).length}ක් පණ ගැහිලා.</p>}
      {wait > 0 && <p className="note">ඊළඟ පුනරීක්ෂණය: {wait === 1 ? 'හෙට' : `තව දින ${wait}කින්`}</p>}
      <Install />
      <p className="note">ඔබේ නම සහ ප්‍රගතිය මේ දුරකථනයේ පමණක් තබා ගන්නවා. කාටවත් යවන්නේ නැහැ.</p>
      {begun && (S.ask ? <><p>ගම් දෙකේම සියලු ප්‍රගතිය මකන්නද?</p><div className="row"><button className="sec" onClick={() => act('wipe')}>ඔව්, මකන්න</button><button className="sec" onClick={() => act('ask', 0)}>නැහැ</button></div></>
        : <button className="sec" onClick={() => act('ask', 1)}>මුල සිට පටන් ගන්න</button>)}
    </div>
  </>
}
