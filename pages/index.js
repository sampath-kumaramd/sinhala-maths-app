import { useCallback, useEffect, useRef, useState } from 'react'
import basics from '../lib/basics'
import { act as step, fresh, load, save } from '../lib/engine'
import Start from '../components/Start'
import Home from '../components/Home'
import Learn from '../components/Learn'
import Quiz from '../components/Quiz'
import Done from '../components/Done'

const SCREENS = { start: Start, home: Home, learn: Learn, quiz: Quiz, done: Done }
// Later sections are separate files, fetched only when a student opens them.
const SECTIONS = { g10: () => import('../lib/grade10') }

export default function App() {
  const [S, setS] = useState(fresh), [ready, setReady] = useState(false)
  const [books, setBooks] = useState({ base: basics }), [lost, setLost] = useState(false), now = useRef()
  now.current = { S, C: books[S.ch] }

  useEffect(() => { setS(load()); setReady(true); document.documentElement.classList.remove('back') }, [])
  useEffect(() => { if (ready) save(S) }, [S, ready])
  useEffect(() => { scrollTo(0, 0) }, [S.v, S.i, S.ch, S.se?.i, S.se?.mode, S.step === 1])
  const fetchBook = useCallback(ch => { setLost(false); SECTIONS[ch]().then(m => setBooks(b => ({ ...b, [ch]: m.default })), () => setLost(true)) }, [])
  useEffect(() => { if (!books[S.ch]) fetchBook(S.ch) }, [S.ch, books, fetchBook])

  const act = useCallback((a, i) => { const { S, C } = now.current; const next = step(S, C, a, i); now.current.S = next; setS(next) }, [])

  if (!books[S.ch]) return <div id="app"><main className="w" style={{ paddingTop: 40 }}>
    <h2>{lost ? 'මේ පාඩම් ගෙන එන්න සිග්නල් මදි' : 'පාඩම් ගෙන එනවා…'}</h2>
    {lost && <div className="row"><button className="go" onClick={() => fetchBook(S.ch)}>නැවත උත්සාහ කරන්න</button><button className="sec" onClick={() => act('section', 'base')}>ආපසු</button></div>}</main></div>
  const Screen = SCREENS[S.v]
  return <div id="app"><Screen S={S} C={books[S.ch]} act={act} ready={ready} /></div>
}
