# ComicDisc

ComicDisc is a local React + TypeScript prototype for discovering comics,
tracking a reading collection, and preparing discussion workflows.

## Stack

- React
- TypeScript
- Vite
- ESLint
- Lucide React icons

## Local commands

```bash
npm install
npm run dev
npm run build
npm run lint
```

The dev server runs on `http://127.0.0.1:5173` by default.

## Project structure

```text
src/
  App.tsx       Main application shell and sample ComicDisc UI
  main.tsx      React entry point
  styles.css    Global responsive styles
```

## Next product steps

- Replace mock comics with a data source.
- Add user collection persistence.
- Add real search and filters.
- Split the UI into feature folders once the prototype grows.
