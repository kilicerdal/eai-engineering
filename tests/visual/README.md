# Optional visual checks

These eight Chromium snapshots cover the dAI room shelf, the Art Room, the eAI landing page and Release Intelligence navigation at desktop and phone widths. The suite runs separately from CI.

Use the Playwright version in the lockfile. Serve a production build locally with `npm run start -- --hostname 127.0.0.1 --port 3100` after building it. For a preview on another local port, set `VISUAL_PORT` to its number. In another terminal, run the comparison from the repository root.

```sh
npx playwright test --config=playwright.visual.config.ts
```

Check failures in `test-results/visual/`. Comparisons never write references. Each operating system has its own images under `tests/visual/references/<platform>/<project>/` because font rendering varies. Review new images before committing them.

To initialize missing references on a new platform, add `--update-snapshots=missing`. To refresh an intentional change, select the affected check. For example, update the phone portrait and verify the result.

```sh
npx playwright test --config=playwright.visual.config.ts --project=phone --grep "Art Room" --update-snapshots=changed
npx playwright test --config=playwright.visual.config.ts
```
