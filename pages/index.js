import { useCallback, useEffect, useRef, useState } from 'react'
import * as fundamentals from '../lib/fundamentals'
import { act as step, fresh, load, save } from '../lib/engine'
import { timeOfDay } from '../lib/art'
import Home from '../components/Home'
import Learn from '../components/Learn'
import Quiz from '../components/Quiz'
import Done from '../components/Done'

const SCREENS = { home: Home, learn: Learn, quiz: Quiz, done: Done }
// Later chapters are separate files, fetched only when a student opens that village.
const CHAPTERS = { quad: () => import('../lib/quadratics') }

export default function App() {
  const [S, setS] = useState(fresh), [ready, setReady] = useState(false), [t, setT] = useState(1)
  const [books, setBooks] = useState({ fund: fundamentals }), [lost, setLost] = useState(false), now = useRef()
  now.current = { S, C: books[S.ch] }

  useEffect(() => { setS(load()); setT(timeOfDay()); setReady(true); const c = setInterval(() => setT(timeOfDay()), 6e4); return () => clearInterval(c) }, [])
  useEffect(() => { if (ready) save(S) }, [S, ready])
  useEffect(() => { scrollTo(0, 0) }, [S.v, S.i, S.ch, S.se?.i])
  const fetchBook = useCallback(ch => { setLost(false); CHAPTERS[ch]().then(m => setBooks(b => ({ ...b, [ch]: m })), () => setLost(true)) }, [])
  useEffect(() => { if (!books[S.ch]) fetchBook(S.ch) }, [S.ch, books, fetchBook])

  const act = useCallback((a, i) => { const { S, C } = now.current; const next = step(S, C, a, i); now.current.S = next; setS(next) }, [])

  if (!books[S.ch]) return <div id="app" className="ready"><main className="w" style={{ paddingTop: 40 }}>
    <h2>{lost ? 'මේ ගම ගෙන එන්න සිග්නල් මදි' : 'ඉහළ ගමට යනවා…'}</h2>
    {lost && <div className="row"><button className="go" onClick={() => fetchBook(S.ch)}>නැවත උත්සාහ කරන්න</button><button className="sec" onClick={() => act('village', 'fund')}>පහළ ගමට</button></div>}</main></div>
  const Screen = SCREENS[S.v]
  return <div id="app" className={ready ? 'ready' : ''}><Screen S={S} C={books[S.ch]} t={t} act={act} ready={ready} /></div>
}
