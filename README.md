# Eleven Minutes a Year

A one-page site showing how Jewish dates that rest on older astronomical
figures have drifted from the seasons they were meant to track.

```bash
npm install
npm run dev     # local site
npm test        # date checks
npm run build   # production build in dist/
```

Every push to `main` is tested and deployed to GitHub Pages.

## Where things are

| File | Job |
|---|---|
| `src/julian.ts` | Day numbers to civil dates |
| `src/tekufot.ts` | When a tekufah falls, by each year length |
| `src/events.ts` | Birkat HaChamah, v'ten tal umatar, Passover |
| `src/hebrew.ts` | Hebrew dates |
| `src/drift.ts` | Days between each tekufah and the real equinox |
| `src/sources.ts` | Quotations, translations and links |
| `src/components/` | The page itself |
