import { useEffect, useRef, useState } from 'react'
import { Logo } from './parts'

// Asks for a name and a grade. Both stay on this phone. The boxes work before the scripts arrive; only the button waits.
export default function Start({ S, act, ready }) {
  const form = useRef(null), [miss, setMiss] = useState('')
  useEffect(() => { if (!ready) return
    const f = form.current; if (S.name && !f.name.value) f.name.value = S.name
    if (S.grade && !f.grade.value) f.grade.value = S.grade }, [ready])
  const go = e => { e.preventDefault(); const f = form.current, name = f.name.value.trim(), grade = +f.grade.value
    if (!name) { setMiss('ඔබේ නම ලියන්න.'); f.name.focus() } else if (!grade) setMiss('ඔබේ ශ්‍රේණිය තෝරන්න.'); else act('enter', { name, grade }) }
  return <main className="w start"><Logo size={72} /><h1>ගණිත පියවර</h1>
    <form ref={form} onSubmit={go} noValidate>
      <label htmlFor="name">ඔබේ නම</label><input id="name" name="name" type="text" maxLength={30} autoComplete="off" />
      <fieldset><legend>ඔබ ඉන්නේ කුමන ශ්‍රේණියේද?</legend><div className="grades">{[10, 11].map(g => <label key={g}><input type="radio" name="grade" value={g} />{g} ශ්‍රේණිය</label>)}</div></fieldset>
      <p role="alert" className="miss">{miss}</p>
      <button className="go" disabled={!ready}>{!ready ? 'මොහොතක් ඉන්න…' : S.grade ? 'හරි' : 'පටන් ගනිමු'}</button>
    </form>
    <p className="note">ඔබේ නම, ශ්‍රේණිය සහ ප්‍රගතිය මේ දුරකථනයේ පමණක් තබා ගන්නවා. කාටවත් යවන්නේ නැහැ.</p>
  </main>
}
