// The sections a student chooses from. Each one is a single path of lessons taken from the chapter files,
// placed by grade with the teacher's guides (docs/syllabus.md).
// A question here is { s: lesson in this section, q: the chapter's own question }.
export const section = (id, parts) => {
  const at = parts.flatMap(([C, lessons]) => lessons.map(s => [C, s]))
  const wrap = (s, q) => ({ s, q })
  return {
    id,
    SKILLS: at.map(([C, s], i) => { const k = C.SKILLS[s], pre = at.findIndex(([D, t]) => D === C && t === k.pre)
      return { ...k, pre: pre < 0 ? null : pre, ex: k.ex.map(q => wrap(i, q)) } }),
    TEST: at.map(([C, s], i) => wrap(i, C.TEST[s])),
    gen: (i, lv) => wrap(i, at[i][0].gen(at[i][1], lv)),
    build: p => { const [C, s] = at[p.s]; return C.build(p.q || { s, t: 'gap' }) },
  }
}
