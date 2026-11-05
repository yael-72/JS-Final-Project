# Memory Card Game — Vanilla JavaScript · HTML5 · CSS3

A timed emoji memory game built with plain JavaScript, with no frameworks or libraries. Players sign up, log in, and race the clock to find every matching pair, with sound effects, animations and a score screen at the end.

The interface is in Hebrew (RTL).

---

## Features

- **User accounts:** sign up and log in. Users and the current session are stored in `localStorage`
- **Personalized home page:** greets the logged-in player by name
- **Memory game:** a randomly shuffled board of emoji card pairs. Flip two cards to find a match
- **Countdown timer:** 2:30 per round, with a warning sound in the last seconds
- **Live stats:** tracks attempts, pairs found and score
- **Audio & media:** click, match, applause and timer sounds, plus a video game-over screen
- **Multi-page flow:** entrance → sign up → home → game → game over (plus an error page)

---

## Tech stack

- **JavaScript (ES6+):** DOM manipulation, events, timers (`setInterval` / `setTimeout`), array shuffling
- **HTML5:** semantic pages, `<audio>` and `<video>` elements
- **CSS3:** layout, transitions and card styling
- **Web Storage API:** `localStorage` for users and the current session

---

## Getting started

No build step needed. Clone the repository and open the entry page in a browser:

```bash
git clone <repo-url>
# open html/enterance.html
```

You can also serve the folder locally (for example with the VS Code Live Server extension) and open `html/enterance.html`.

---

## Project structure

```
├── html/     # enterance, signIn, home, game, gameOver, error
├── css/      # one stylesheet per page
├── js/       # one script per page: game logic, auth, navigation
└── images/   # images, sounds and video assets
```
