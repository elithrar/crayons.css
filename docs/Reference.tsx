import { useEffect, useRef, useState } from "react";
import {
  Card,
  CodeBlock,
  Heading,
  Highlight,
  Icon,
  IconButton,
  Input,
  InputGroup,
  Link,
  Sticker,
  type StickerName,
} from "crayons.css";
import {
  componentHref,
  componentNames,
  directory,
  follow,
  pageHref,
  searchComponents,
  type ComponentName,
} from "./directory.js";
import { examples } from "./reference/index.js";
import { guides, type GuideName } from "./Guide.js";
import "./reference.css";

const stickers = {
  buttons: "star",
  forms: "zigzag",
  controls: "bolt",
  menus: "heart",
  dialogs: "planet",
  feedback: "sparkle",
  navigation: "arrow",
  content: "flower",
  palette: "rainbow",
  art: "sun",
  player: "note",
  install: "cassette",
} satisfies Record<GuideName | "install", StickerName>;

function Directory({ name }: { name: ComponentName }) {
  const [query, setQuery] = useState("");
  const list = useRef<HTMLUListElement>(null);
  const matches = searchComponents(query);

  useEffect(() => {
    const menu = list.current;
    if (!menu) return;
    const active = menu.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active) {
      menu.scrollTop = 0;
      return;
    }
    const top = active.offsetTop;
    if (top < menu.scrollTop || top + active.offsetHeight > menu.scrollTop + menu.clientHeight) {
      menu.scrollTop = top - menu.clientHeight / 2;
    }
  }, [name, query]);

  return (
    <nav className="ref-directory" aria-label="Component reference">
      <Link href={pageHref("catalog")} onClick={follow}>
        <Icon name="arrow-left" /> Component index
      </Link>
      <InputGroup>
        <Icon name="search" />
        <Input
          type="search"
          aria-label="Search components"
          placeholder="Find a component"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            const first = list.current?.querySelector("a");
            if (event.key === "Enter") first?.click();
            if (event.key === "ArrowDown" && first) {
              event.preventDefault();
              first.focus();
            }
          }}
        />
      </InputGroup>
      <button
        className="ref-skip"
        type="button"
        onClick={() => document.getElementById("example")?.focus()}
      >
        Skip to example
      </button>
      <ul ref={list}>
        {matches.map((key) => (
          <li key={key}>
            <a
              href={componentHref(key)}
              onClick={follow}
              aria-current={name === key ? "page" : undefined}
            >
              {name === key ? <Highlight>{key}</Highlight> : key}
            </a>
          </li>
        ))}
      </ul>
      {!matches.length && <p role="status">No matches. Try “slider” or “music”.</p>}
    </nav>
  );
}

export default function Reference({ name }: { name: ComponentName }) {
  const [revision, setRevision] = useState(0);
  const [group, description] = directory[name];
  const { Demo, source, props } = examples[name];
  const position = componentNames.indexOf(name);
  const previous = componentNames[position - 1];
  const next = componentNames[position + 1];
  const groupLabel = group === "install" ? "Installation" : guides[group].label;
  return (
    <div className="reference">
      <Directory name={name} />
      <article className="ref-body" key={name}>
        <div className="ref-heading">
          <Heading level={1}>
            <Highlight>{name}</Highlight> <Sticker name={stickers[group]} size="1.05em" />
          </Heading>
          <Link href={pageHref(group)} onClick={follow}>
            {groupLabel} <Icon name="arrow-right" />
          </Link>
          <p>{description}</p>
        </div>
        <Card tape className="ref-preview">
          <IconButton
            className="ref-reset"
            aria-label="Reset example"
            title="Reset example"
            size="sm"
            variant="ghost"
            icon="undo"
            onClick={() => setRevision((value) => value + 1)}
          />
          <div id="example" className="ref-demo" data-component={name} tabIndex={-1}>
            <Demo key={revision} />
          </div>
        </Card>
        <CodeBlock language="TSX" source={source} />
        {props.length > 0 && (
          <section className="ref-props">
            <Heading>{/^[a-z]/.test(name) ? "Usage notes" : "Key props"}</Heading>
            <dl>
              {props.map(([prop, detail]) => (
                <div key={prop}>
                  <dt>
                    <code>{prop}</code>
                  </dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <nav className="ref-neighbors" aria-label="Nearby components">
          {previous && (
            <Link href={componentHref(previous)} onClick={follow} rel="prev">
              <Icon name="arrow-left" /> {previous}
            </Link>
          )}
          {next && (
            <Link href={componentHref(next)} onClick={follow} rel="next">
              {next} <Icon name="arrow-right" />
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}
