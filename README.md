# AutoHub

AutoHub is a React car-listing practice project built with Vite, Redux Toolkit,
React Router, and React Bootstrap.

## Run the project

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Check the project with:

```bash
npm run lint
npm run build
```

## Where to find things

| Location | Purpose |
| --- | --- |
| `src/main.jsx` | Starts React and provides the Redux store. |
| `src/App.jsx` | Connects the browse, car details, favourites, compare, and account routes. |
| `src/pages/` | Page components, including the car listing and details pages. |
| `src/components/` | Reusable car cards, search, filters, sorting, and comparison. |
| `src/data/cars.js` | Starter car listings. |
| `src/redux/` | Car, user, and theme state, plus the Redux store. |
| `src/index.css`, `src/App.css` | Global and app styles. |

## How the app works

1. `src/main.jsx` gives the app access to the Redux store.
2. `src/App.jsx` matches the URL to a page and passes car, favourite, and comparison data to it.
3. Page and component events dispatch Redux actions to update cars, favourites, and the compare list.
4. The Redux store restores and saves listings, account-related state, favourites, comparison selections, and the theme in browser `localStorage`.

## React concepts to notice

- Components display the pages, cards, and controls.
- Props pass data and event handlers between components.
- Redux shares car and user-related state across routes.
- Array methods help find, filter, and display listings.
- React Router connects URLs to page components.

> Demo only: account information stored in this browser is not real security and must not be used for real accounts.
