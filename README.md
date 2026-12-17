# FIFA Player Collection

A responsive React + Vite player-card page styled with Bootstrap and custom CSS.

## Run locally

1. Open a terminal in this folder.
2. Run `npm install` if dependencies have not been installed.
3. Run `npm run dev`.
4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Project files

- `src/players.js` holds the player data used by the collection.
- `src/Player.jsx` is the reusable, prop-driven trading card. It supplies defaults for each card field and inline accent styling.
- `src/PlayersList.jsx` maps the player data into responsive Bootstrap columns and passes each record to `Player`.
- `src/App.jsx` renders the page header, collection heading, list and footer.
- `src/App.css` contains the stadium backdrop, card design, hover effects and responsive adjustments.
- `src/index.css` contains the global page reset and base styling.
- `src/main.jsx` loads Bootstrap CSS and mounts the React app.
- `index.html` provides the page title and metadata.

## Available scripts

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run preview` previews the production build.
- `npm run lint` checks the source with ESLint.
