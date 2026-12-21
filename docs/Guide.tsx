import { lazy, Suspense, useRef } from "react";
import { CodeBlock, Heading, Highlight, Icon, Link, Spinner } from "crayons.css";
import Player from "./pages/player.js";
import { recordingURL, tunes } from "./radio.js";
import { componentHref, componentNames, directory, follow, pageHref } from "./directory.js";

export const guides = {
  buttons: {
    label: "Buttons",
    description:
      "Use a native button for an action and a toggle for a persistent choice. Give every icon button an accessible name.",
    sample: lazy(() => import("./pages/buttons.js")),
  },
  forms: {
    label: "Fields",
    description:
      "Field links a control to its label, description and validation error. Select offers fixed choices. Combobox lets you search the list.",
    sample: lazy(() => import("./pages/forms.js")),
  },
  controls: {
    label: "Controls",
    description:
      "Pass a number to a slider for one handle, or an array for a range. Set thumbLabels so each handle has a distinct name.",
    sample: lazy(() => import("./pages/controls.js")),
  },
  menus: {
    label: "Menus & popovers",
    description:
      "Use arrow keys to move through the menu. Escape closes it and returns focus to the trigger. Help opens with a tap or keypress.",
    sample: lazy(() => import("./pages/menus.js")),
  },
  dialogs: {
    label: "Dialogs",
    description:
      "Group the trigger and popup in a Root. Add a title, description and an explicit close action.",
    sample: lazy(() => import("./pages/dialogs.js")),
  },
  feedback: {
    label: "Feedback",
    description:
      "Progress tracks work toward a goal. Meter shows a reading. Put a Toast.Provider around components that send notifications.",
    sample: lazy(() => import("./pages/feedback.js")),
  },
  navigation: {
    label: "Navigation",
    description:
      "Group related actions in a toolbar. Use tabs for views and an accordion for sections you can open and close.",
    sample: lazy(() => import("./pages/navigation.js")),
  },
  content: {
    label: "Type & layout",
    description:
      "Paper adds a grainy background. Card adds a crayon frame. Use Highlight on a short phrase to draw attention to it.",
    sample: lazy(() => import("./pages/content.js")),
  },
  palette: {
    label: "Colors",
    description:
      "Give a group one color with Crayons, then override individual controls using the color prop. Menus and dialogs keep the group color when they open.",
    sample: lazy(() => import("./pages/palette.js")),
  },
  art: {
    label: "Icons & stickers",
    description:
      "Pick a drawing to resize it and copy the JSX. You can recolor icons, too. Add a label if the drawing conveys meaning.",
    sample: lazy(() => import("./pages/art.js")),
  },
  player: {
    label: "Music player",
    description:
      "Give AudioPlayer a track URL and a title. Add next and previous callbacks for a playlist. Astro renders the three demo tunes when it builds the gallery.",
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
