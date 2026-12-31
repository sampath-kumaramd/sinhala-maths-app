// Small pieces shared by every screen.
import { useEffect } from 'react'
import { clock } from '../lib/engine'

// Marked text to HTML. The text always comes from lib/, never from the student.
const maths = t => t.replace(/[xy]/g, '<i>$&</i>').replace(/(\d+)⁄(\d+)/g, (_, a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`)
const html = t => t.replace(/`([^`]*)`/g, (_, a) => `<span class="m">${maths(a)}</span>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
const H = ({ as: T = 'span', t, ...p }) => <T {...p} dangerouslySetInnerHTML={{ __html: t }} />
export const Text = ({ t, ...p }) => <H t={html(t)} {...p} />
export const Maths = ({ t, className = 'm', ...p }) => <H t={maths(t)} className={className} {...p} />
export const Fig = ({ svg }) => <H as="div" className="fig" t={svg} />

// Frequency table. The first row is the heading.
export const Table = ({ rows: [head, ...rows] }) => <table className="tab"><thead><tr>{head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="m">{c}</td>)}</tr>)}</tbody></table>

export const Clock = ({ ms }) =>
  <span className="clock"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="10" cy="10" r="8" /><path d="M10 5.500V10l3 2" /></svg><span className="sr">ගත වූ කාලය </span>{clock(ms)}</span>

// The same drawing as public/icon.svg
export const Logo = ({ size }) => <svg className="logo" viewBox="0 0 100 100" width={size} height={size} aria-hidden="true"><rect width="100" height="100" rx="22" fill="#0b7a5b" />
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 74h16V60h16V46h16" stroke="#fff" strokeWidth="10" /><path d="M70 46V21" stroke="#ffc62e" strokeWidth="6" /><path d="M70 20l18 7.500-18 7.500z" fill="#ffc62e" stroke="#ffc62e" strokeWidth="3" /></g></svg>

// bar is [done, all]
export const Top = ({ act, bar, children }) =>
  <div className="top"><div className="w">
    <button className="x" aria-label="පාඩම් ලැයිස්තුවට ආපසු" onClick={() => act('home')}>×</button>
    {bar ? <div className="bar" role="img" aria-label={`${bar[1]}න් ${bar[0]}ක්`}><i style={{ transform: `scaleX(${bar[0] / bar[1]})` }} /></div> : <div className="gap" />}
    {children}
  </div></div>

export const Work = ({ steps }) =>
  <ol className="work">{steps.map(([m, why], i) => <li key={i}><Maths t={m} /><Text as="p" t={why} /></li>)}</ol>

export const STATUS = { new: 'තවම පටන් ගෙන නැහැ', weak: 'මෙතැනට අවධානය ඕනෑ', learn: 'පුහුණු වෙමින්', ok: 'පරීක්ෂාවේදී හරි', strong: 'ශක්තිමත්' }

// Brings new feedback or a new step into view above the buttons.
export const useShow = deps => useEffect(() => {
  const f = [...document.querySelectorAll('.fb,.work li:last-child')].pop(); if (!f) return
  const d = document.querySelector('.dock').offsetHeight, r = f.getBoundingClientRect()
  if (r.bottom > innerHeight - d) scrollBy({ top: Math.min(r.bottom - innerHeight + d + 16, r.top - 60) })
}, deps)
