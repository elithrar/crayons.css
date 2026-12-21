# Working on Crayons

Use Node 24 to match CI. Astro renders the sampler from the TypeScript source
and hydrates it with React. Both the dev server and the build generate three
demo tracks from `docs/radio.ts` in `docs/public/radio`.

```sh
npm ci
npm run dev
```

Open **Components → Find a component** or press ⌘K or Ctrl+K to jump to an example.
The plain text on each page comes from the same file as the running demo.

## Changing a component

- Edit `src/components` and `styles`. Add exports to `src/index.ts` and
  stylesheets to `styles.css`. Register each export in `docs/directory.ts`,
  add its demo in `docs/reference` and write its usage notes in
  `docs/reference/props.ts`. The group examples live in `docs/pages`.
- Cover public types in `test/contracts.tsx`. Try the component with a keyboard,
  on a narrow screen and with a different crayon.
- Run `npm run format` to apply Oxfmt. Run the checks and browser tests before
  sending a change.

```sh
npm run check
npx playwright install chromium firefox webkit
npm run test:browser
```

`check` runs Oxfmt, type-aware Oxlint, TypeScript, server rendering, bundle checks and
the npm file list. It also builds the library and gallery. Playwright tests
the built gallery and a separate consumer of the package.

Commit the updated `dist` with your source. GitHub installs use those files
without a build step. Use `npm run build:lib` to regenerate them on their own.

## Changing the drawings

The avatar builder assembles its SVG in `src/avatar`. The choice names in
`design.ts` also define the public `AvatarDesign` type. Check new artwork in
both the thumbnails and the exported portrait with `npm run test:browser -- avatar`.

The finished icons, stickers and textures ship in the package. To redraw them, edit
`scripts/draw.py` or `scripts/wax.py` and run from the repository root.

```sh
python3.13 -m venv .venv
.venv/bin/python -m pip install -r scripts/requirements.txt
.venv/bin/python scripts/draw.py
npm run check
```

Review the textures, icon names and atlas positions together. To refresh the
README screenshots and social image after rebuilding the gallery, run
`CRAYONS_SCREENSHOTS=1 npm run test:browser -- screenshots --project=chromium`.

## Deploying the demo

`npm run verify:docs` checks the Astro build with the Cloudflare CLI.
The site is static. Only requests to `/radio/*` use a small Worker so
browsers can request just part of a demo track when seeking.
A maintainer signed in to Cloudflare can run
`npm run deploy:docs` to publish `docs/dist` at
[crayons.questionable.services](https://crayons.questionable.services/).
