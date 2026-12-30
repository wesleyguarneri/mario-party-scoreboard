# Mario Party Scoreboard

Tracks Mario Party wins for the friend group. React + Vite, no backend: all
the data lives in two JSON files in `src/data/`.

## Adding a match

Open **`src/data/matches.json`** and add a line to the end of the list:

```json
  {"match": 24, "date": "2026-12-27", "winner": "Evan", "players": ["Dylan", "Evan", "Mercy", "Wesley"]},
  {"match": 25, "date": "2027-01-03", "winner": "Noah", "players": ["Noah", "Evan", "Wesley", "Swanson"]}
]
```

- **match**: the next number (no gaps).
- **date**: `YYYY-MM-DD`.
- **winner**: must also appear in `players`.
- **players**: names spelled exactly as in `src/data/players.json` (capitals count).
- Every line ends with a comma **except the last one**.

That's it. Scores, rankings, win rates and player pages all update from this file.

**From your phone:** open the file on github.com, tap the ✏️ pencil, add the
line, and commit. If the site is connected to a host (Vercel, Netlify, GitHub
Pages…), it rebuilds automatically.

### Adding a new player

Add them to **`src/data/players.json`** with a name, an emoji and a color:

```json
  {"name": "Sam", "emoji": "🐙", "color": "#ff8c42"}
```

### Mistakes are caught before they go live

`npm run build` first runs `npm run check`, which validates the data: unknown or
misspelled names, a winner who wasn't playing, skipped match numbers, impossible
dates, dates out of order, broken JSON. If anything is wrong the build fails with
a message saying which match to fix, so the live site keeps showing the last good
version. Run `npm run check` yourself any time.

## Development

```sh
npm install
npm run dev      # local dev server
npm run check    # validate src/data/*.json
npm run build    # check + production build into dist/
npm run lint
```
