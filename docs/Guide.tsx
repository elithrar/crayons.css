import { lazy, Suspense, useRef } from "react";
import { CodeBlock, Heading, Highlight, Icon, Link, Spinner } from "crayons.css";
import Player from "./pages/player.js";
import { recordingURL, tunes } from "./radio.js";
import { componentHref, componentNames, directory, follow, pageHref } from "./directory.js";

export const guides = {
  buttons: {
    label: "Buttons",
    description:
      "The heart and the Favorite button share the same bit of React state. Click one and keep an eye on the other.",
    sample: lazy(() => import("./pages/buttons.js")),
  },
  forms: {
    label: "Fields",
    description:
      "I used a Select for the three audio formats and a Combobox for the instruments so you can type “sax” to find the saxophone.",
    sample: lazy(() => import("./pages/forms.js")),
  },
  controls: {
    label: "Controls",
    description:
      "The same Slider takes a single number for the playback level or a pair of numbers for the start and end of a loop.",
    sample: lazy(() => import("./pages/controls.js")),
  },
  menus: {
    label: "Menus & popovers",
    description:
      "You can get all the way from Songs to the playback speed with the arrow keys. Escape takes you back out, one menu at a time.",
    sample: lazy(() => import("./pages/menus.js")),
  },
  dialogs: {
    label: "Dialogs",
    description:
      "I’d use a Dialog to rename a track and an AlertDialog to double-check that you really meant to remove it.",
    sample: lazy(() => import("./pages/dialogs.js")),
  },
  feedback: {
    label: "Feedback",
    description:
      "I use Progress for things that finish, like an upload, and Meter for things that go up and down, like the input level on a mic.",
    sample: lazy(() => import("./pages/feedback.js")),
  },
  navigation: {
    label: "Navigation",
    description:
      "You only have to press Tab once to get past the whole toolbar. If you want to use it, the arrow keys move between buttons.",
    sample: lazy(() => import("./pages/navigation.js")),
  },
  content: {
    label: "Type & layout",
    description:
      "Paper gives you the same grainy background as this page. If you’re wondering how to stick a Card to it, there’s a tape prop.",
    sample: lazy(() => import("./pages/content.js")),
  },
  palette: {
    label: "Colors",
    description:
      "You can set a color for your whole app with Crayons and still give the record button its own color prop (presumably red).",
    sample: lazy(() => import("./pages/palette.js")),
  },
  art: {
    label: "Icons & stickers",
    description:
      "Pick an icon or sticker and try resizing it. The JSX you copy includes your changes, right down to the color of the icon.",
    sample: lazy(() => import("./pages/art.js")),
  },
  player: {
    label: "Music player",
    description:
      "All AudioPlayer needs is a URL and a track title. For the playlist here, I’ve hooked up onPrevious and onNext to cycle through an array of three songs.",
    sample: PlayerDemo,
  },
};

function PlayerDemo() {
  const tracks = tunes.map((tune, i) => ({
    src: recordingURL(i),
    title: tune.title,
    artist: "Crayons Radio",
  }));
  return (
    <div className="player-demo">
      <Player tracks={tracks} />
    </div>
  );
}

export type GuideName = keyof typeof guides;
const sources = import.meta.glob<string>("./pages/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
});

export default function Guide({ name }: { name: GuideName }) {
  const { label, description, sample: Sample } = guides[name];
  const details = useRef<HTMLDetailsElement>(null);
  const source = sources["./pages/" + name + ".tsx"]!;
  return (
    <article className="guide">
      <div className="guide-heading">
        <Heading level={1}>
          <Highlight>{label}</Highlight>
        </Heading>
        <p>{description}</p>
        <button
          type="button"
          aria-controls="source"
          onClick={() => {
            if (!details.current) return;
            details.current.open = true;
            details.current.scrollIntoView();
            details.current.querySelector("summary")?.focus();
          }}
          className="source-link"
        >
          View code <Icon name="chevron-down" />
        </button>
      </div>
      <div className="guide-examples">
        <Suspense fallback={<Spinner label="Loading examples" />}>
          <Sample />
        </Suspense>
      </div>
      <details ref={details} className="guide-source" id="source">
        <summary>Example code</summary>
        <CodeBlock language="tsx" source={source.trim()} />
      </details>
      <nav className="guide-links" aria-label="Individual examples">
        {componentNames
          .filter((key) => directory[key][0] === name)
          .map((key) => (
            <Link key={key} href={componentHref(key)} onClick={follow}>
              {key}
            </Link>
          ))}
      </nav>
      <Link href={pageHref("sampler")} onClick={follow}>
        Back to the sampler
      </Link>
    </article>
  );
}
