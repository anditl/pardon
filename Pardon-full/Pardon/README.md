# Pardon — the forgiving chess engine

## Run the website

Open `index.html` in a modern browser. Keep the JavaScript files and
`logo.png` in the same folder. No build step or server is required for the
local demo. For hosting, upload the entire folder to a static web host.

## Project files

- `index.html` — board, controls, coaching interface and logo animation
- `pardon.js` — chess rules, position handling, search and move evaluation
- `coach.js` — explanations and tactical heuristics
- `coordinator.js` — generic finding ranking and verification framework
- `coordinate-pardon.js` — adapter connecting the coach to that framework
- `sounds.js` — embedded sound assets
- `logo.png` — Pardon logo

## Use the engine in a browser

Load the engine before your application code.

```html
<script src="pardon.js"></script>
<script>
  const game = new Pardon();
  console.log(game.moves());             // legal UCI moves
  game.move('e2e4');                     // returns true if legal
  console.log(game.fen());               // current position
  const result = game.search({ depth: 3, time: 1500 });
  console.log(result.move, result.score, result.pv);
</script>
```

UCI moves use coordinate notation, such as `e2e4` or `e7e8q`.
The search score is in centipawns from the side to move. The search result
also includes depth, nodes, elapsed milliseconds and nodes per second.
Search runs synchronously. In a responsive application, run it in a Web
Worker or separate process.

## Use the engine in Node.js

```js
const Pardon = require('./pardon.js');
const game = new Pardon();
game.move('e2e4');
const best = game.search({ depth: 3, time: 1500 });
console.log(best.move);
```

Useful methods

- `new Pardon(fen)` loads a FEN position. Omit the argument for the starting position.
- `game.fen()` exports the current position.
- `game.moves()` returns legal coordinate moves.
- `game.move(uci)` applies a legal move and returns a boolean.
- `game.status()` reports playing, checkmate, stalemate or draw.
- `game.search({ depth, time })` searches with a depth and time budget in milliseconds.
- `game.judge(uci, depth)` compares a proposed move against the search's preferred move.

## Add coaching

In a browser, load `pardon.js`, `coach.js`, `coordinator.js` and
`coordinate-pardon.js` in that order. Then call
`game.judge('e2e4', 3)` for a result with `loss`, `uncertain`, `best`,
`threat` and `why`. Use `game.describe(uci)` for a move description.
Run searches off the UI thread when integrating into a larger app.

For Node.js coaching, initialize the adapter globals before loading the scripts.

```js
const Pardon = require('./pardon.js');
global.Pardon = Pardon;
const Coordinator = require('./coordinator.js');
global.ChessCoordinator = Coordinator;
require('./coach.js');
require('./coordinate-pardon.js');
const game = new Pardon();
console.log(game.judge('e2e4', 3));
```

The coordinator currently uses the Pardon coach as one provider.
Additional providers can be registered through `Pardon.coordinator.register`.
Provider functions receive the analysis context and return findings with a
message and numeric priority. The adapter verifies proposed moves when present.
The framework ranks findings and isolates provider errors.

## Limitations

Pardon is a lightweight educational engine. Tactical explanations use heuristics
and limited search and can be wrong, especially in complex positions.
The engine is not a replacement for a stronger tournament engine.
The website's coaching and engine run locally.

The engine source header identifies MIT licensing. Check asset ownership and
licensing before redistributing the logo or sounds.
