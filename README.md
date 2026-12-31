# Sinhala maths app

A phone-first app in Sinhala that helps grade 10–11 students in Sri Lanka find the maths they are weak at, learn it from easy to hard, and remember it. Working name: ගණිත පියවර. It is a small Next.js app that installs on a phone and works offline.

```
npm install
npm run dev      # open http://localhost:3000
npm test         # check the maths; must say "0 bad"
npm run build    # make the finished app in out/
```

Offline use and installing only work in the finished app, not in `npm run dev`.

Work on it with Claude Code by running `claude` in this folder. Plans and decisions are in `docs/product.md`, and teaching research is in `docs/teaching-research.md`.

An earlier version, where each lesson brought a place in a village to life, is kept in the branch `village-version`.
