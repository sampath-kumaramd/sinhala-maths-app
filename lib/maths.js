// Small helpers that write maths the way the Sinhala textbooks print it.
export const n = v => v < 0 ? '−' + -v : '' + v              // −3
export const pr = v => v < 0 ? '(' + n(v) + ')' : '' + v      // (−3)
export const sg = v => v < 0 ? ' − ' + -v : ' + ' + v         // " − 3"
export const cx = (a, x = 'x') => a === 1 ? x : a === -1 ? '−' + x : n(a) + x
export const sx = (a, x = 'x') => a === 0 ? '' : (a < 0 ? ' − ' : ' + ') + cx(Math.abs(a), x)
export const sc = c => c === 0 ? '' : sg(c)
export const fr = (a, b) => a + '⁄' + b                       // shown as a stacked fraction
export const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
export const pm = (a, b) => R(a, b) * (Math.random() < .5 ? -1 : 1)
export const pick = a => a[R(0, a.length - 1)]
export const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a)
export const NEAR = 'නිවැරදි කොටස් තියාගෙන, රතු කොටු නැවත බලන්න.'

// Which answer boxes are right. A pair listed in q.un may be answered in either order.
export function check(q, v) {
  const r = q.ans.map((a, i) => v[i] === a)
  for (const [i, j] of q.un || []) {
    if (v[i] === q.ans[j] && v[j] === q.ans[i]) r[i] = r[j] = true
    else if (!(r[i] || r[j])) { if (v[i] === q.ans[j]) r[i] = true; if (v[j] === q.ans[i]) r[j] = true }
  }
  return r
}
