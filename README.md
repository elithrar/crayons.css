# [Crayons](https://crayons.questionable.services/)

I got a little carried away with the buttons & sliders in Button Jam and ended up with a React component library.

[![Crayons sampler with buttons, music and form controls](docs/screenshots/sampler.jpg)](https://crayons.questionable.services/)

- Pick a crayon for the whole app or mix and match nine colors.
- Paper, wax, lettering, icons and stickers are included.
- [Base UI](https://base-ui.com/react/) handles keyboard navigation and focus for menus and dialogs.

<img src="docs/screenshots/colors.jpg" width="49%" alt="A purple play button and slider" /> <img src="docs/screenshots/postcard.jpg" width="49%" alt="A postcard made with Crayons stickers" />

## Install

With React 19 and an ESM bundler that supports CSS imports, install from the tip of `main`.

```sh
npm install github:elithrar/crayons.css#main
```

```sh
pnpm add github:elithrar/crayons.css#main && pnpm up crayons.css
```

Import the stylesheet once.

```tsx
import { useState } from "react";
import { Button, Crayons, Slider } from "crayons.css";
import "crayons.css/styles.css";

export function Amp() {
  const [volume, setVolume] = useState(6);

  return (
    <Crayons color="purple">
      <Slider label="Volume" max={11} value={volume} onValueChange={setVolume} showValue />
      <Button color="yellow" onClick={() => setVolume(11)}>
        Turn it up to 11
      </Button>
    </Crayons>
  );
}
```

In Astro, use `<Amp client:load />` with `@astrojs/react`.
Try [every component](https://crayons.questionable.services/components/) or run `npm ci && npm run dev` from a clone.

[Apache 2.0](LICENSE)
