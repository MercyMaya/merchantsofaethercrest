# Merchants of Aethercrest — VS Code Starter

This is the local dev starter for the project. It uses **Vite + React + Tailwind**.
The goal: open in VS Code, run it, ship it, flex it on the portfolio.

## Quickstart
```bash
npm i
npm run dev
```
Then open the printed localhost URL.

## Build for DreamHost
```bash
npm run build
```
Upload the contents of `/dist` to your DreamHost site (e.g. `merchantsofaethercrest.voxursa.com`).

## Notes
- Tailwind is preconfigured.
- Fonts come from Google Fonts: *Cinzel Decorative* for display and *Inter* for UI.
- The main game screen lives in `src/App.jsx` and is absolutely drenched in comments so Future Me remembers what Past Me was doing.
- Keep secrets out of git. Use `.env.local` if needed (already gitignored).

## Next
- Swap mock data for a tiny OOP game model.
- Add localStorage save slots.
- Wire to a PHP/MySQL endpoint if needed (DreamHost-friendly).
