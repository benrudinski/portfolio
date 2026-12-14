# ben rudinski

My portfolio site. Headings type themselves in with particles, and each project's
visual is a particle scene that re-forms as you scroll. Three of the projects
(RouteBuddy, ELBURR and the World Cup simulator) run right on the page.

Built with TypeScript, Vite and three.js. No framework.

```
npm install
npm run dev
```

- `src/page.ts` builds the page, `src/content.ts` and `src/story.ts` hold the text
- `src/morph/` is the particle system (GPU morph between targets, in GLSL)
- `src/shapes/` has the particle scenes for each project
- `src/particles/typer.ts` types the headings
- `public/projects/` holds the playable apps

Add `#resume` to the URL for a plain one-page résumé.

## Projects

- [RouteBuddy](https://github.com/benrudinski/routebuddy)
- [ELBURR](https://github.com/benrudinski/elburr)
- [WorldCupSim](https://github.com/benrudinski/worldcupsim)
- [Prediction market bot](https://github.com/benrudinski/predmarket-bot)
