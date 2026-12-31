// Small pieces shared by every screen.
import { bird, strip, thumb } from '../lib/art'
import { alive } from '../lib/engine'

// Marked text to HTML. The text always comes from lib/, never from the student.
const maths = t => t.replace(/[xy]/g, '<i>$&</i>').replace(/(\d+)⁄(\d+)/g, (_, a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`)
const html = t => t.replace(/`([^`]*)`/g, (_, a) => `<span class="m">${maths(a)}</span>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
const H = ({ as: T = 'span', t, ...p }) => <T {...p} dangerouslySetInnerHTML={{ __html: t }} />
export const Text = ({ t, ...p }) => <H t={html(t)} {...p} />
export const Maths = ({ t, className = 'm', ...p }) => <H t={maths(t)} className={className} {...p} />
export const Art = ({ svg, as = 'div', ...p }) => <H as={as} t={svg} {...p} />

export const Say = ({ mood = '', className = '', children }) =>
  <div className={'say ' + className}><Art svg={bird(mood)} /><div>{children}</div></div>

export const Top = ({ title, act, dots }) =>
  <div className="w bar">
    <button className="x" aria-label="ගමට ආපසු" onClick={() => act('home')}>×</button><span>{title}</span>
    {dots && <div className="dots" role="img" aria-label={`${dots[1]}න් ${dots[0]}ක්`}>{Array.from({ length: dots[1] }, (_, i) => <i key={i} className={i < dots[0] ? 'f' : ''} />)}</div>}
  </div>

export const Scene = ({ S, t, i, tall, joy }) =>
  <Art className={'strip' + (tall ? ' tall' : '')} svg={strip({ ch: S.ch, i, on: alive(S, i), tall, joy, look: S.look, t })} />

export const Work = ({ steps }) =>
  <ol className="work">{steps.map(([m, why], i) => <li key={i}><Maths t={m} /><Text as="p" t={why} /></li>)}</ol>

export const stars = k => '★'.repeat(Math.min(k.lv, 3)) + '☆'.repeat(3 - Math.min(k.lv, 3))
export const STATUS = { new: 'තවම පටන් ගෙන නැහැ', weak: 'මෙතැනට අවධානය ඕනෑ', learn: 'පුහුණු වෙමින්', ok: 'පරීක්ෂාවේදී හරි', strong: 'ශක්තිමත්' }

export const Lessons = ({ S, C, act, places, only }) =>
  <ol className="steps">{only.map(i => { const k = S.p[S.ch][i]; return <li key={i}><button onClick={() => act('learn', i)}>
    <Art as="span" svg={thumb(S.ch, i, alive(S, i))} /><span><b>{C.SKILLS[i].name}</b><small>{places[i].n}: {STATUS[k.st]} {stars(k)}</small></span></button></li> })}</ol>
