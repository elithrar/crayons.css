import { lazy, Suspense, useEffect, useState, useSyncExternalStore } from "react";
import {
  Button,
  ColorPicker,
  CommandPalette,
  Kbd,
  Crayons,
  Heading,
  Highlight,
  Icon,
  Menu,
  Spinner,
  Sticker,
  Toast,
  type CrayonColor,
} from "crayons.css";
import "crayons.css/styles.css";
import "./book.css";
import Sampler from "./Sampler.js";
import Postcard from "./examples/Postcard.js";
import Guide, { guides } from "./Guide.js";
import Install from "./Install.js";
import Catalog from "./Catalog.js";
import {
  componentNames,
  componentHref,
  directory,
  navigate,
  componentSlug,
  follow,
  isComponentName,
  pageHref,
  type ComponentName,
} from "./directory.js";

const Reference = lazy(() => import("./Reference.js"));

const pages = {
  catalog: { label: "Find a component" },
  sampler: { label: "All together" },
  ...guides,
  studio: { label: "Postcard studio" },
  install: { label: "Install" },
};
const commands = componentNames.map((name) => {
  const [group, description, ...keywords] = directory[name];
  return { id: name, label: name, description, keywords: [group, ...keywords] };
});

type Route = keyof typeof pages | ComponentName;
function isPage(key: string): key is keyof typeof pages {
  return Object.hasOwn(pages, key);
}
function currentPage(): Route {
  const path = location.pathname.replace(/\/$/, "");
  if (path === "/components") return "catalog";
  const hash = location.hash.slice(1);
  if (!path || location.protocol === "file:") {
    if (isPage(hash) || isComponentName(hash)) return hash;
  }
  return componentNames.find((name) => "/components/" + componentSlug(name) === path) ?? "sampler";
}

function subscribe(change: () => void) {
  const events = ["hashchange", "popstate", "crayons:navigate"];
  for (const event of events) window.addEventListener(event, change);
  return () => {
    for (const event of events) window.removeEventListener(event, change);
  };
}

export default function Gallery({ initialPage = "sampler" }: { initialPage?: Route }) {
  // Keep the static page inert until React has read the URL and can handle edits.
  const clientRoute = useSyncExternalStore<Route | null>(subscribe, currentPage, () => null);
  const route = clientRoute ?? initialPage;
  // The sampler starts with a mixed box. After the first pick, even yellow,
  // the shortcuts and player use the chosen color.
  const [picked, setPicked] = useState<CrayonColor>();
  const color = picked ?? "yellow";
  const [search, setSearch] = useState(false);
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.shiftKey ||
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "k"
      )
        return;
      event.preventDefault();
      if (!document.querySelector('[role="dialog"][data-open], [role="alertdialog"][data-open]'))
        setSearch(true);
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const [selection, setSelection] = useState<string[]>([]);
  const title = isComponentName(route)
    ? route
    : route === "catalog"
      ? "Component index"
      : pages[route].label;
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      route === "sampler" ? "Crayons · React components built for fun" : title + " · Crayons";
  }, [title, route]);
  return (
    <Crayons color={color}>
      <div
        className="book cr"
        data-crayon={color}
        data-picked={picked}
        inert={clientRoute === null}
      >
        <header className="book-header">
          <a
            className="book-logo"
            href={pageHref("sampler")}
            onClick={follow}
            aria-label="Crayons home"
          >
            <img alt="Crayons" width={955} height={265} src="/crayons.webp" />
          </a>
          {route === "studio" ? (
            <Heading level={1} className="studio-title">
              <Highlight>Postcard studio</Highlight>
            </Heading>
          ) : (
            <div className="book-palette">
              <span className="book-tip">
                Pick a color!
                <Sticker name="arrow" size={43} />
              </span>
              <ColorPicker
                value={color}
                onValueChange={setPicked}
                onClickCapture={(event) => {
                  if (
                    !picked &&
                    event.target instanceof Element &&
                    event.target.closest('[role="radio"][data-checked]')
                  )
                    setPicked(color);
                }}
              />
            </div>
          )}
          <nav aria-label="Examples" className="book-nav">
            <Menu.Root>
              <Menu.Trigger render={<Button />}>
                <Icon name="menu" />
                Components
              </Menu.Trigger>
              <Menu.Popup
                positionerProps={{
                  align: "end",
                  role: "navigation",
                  "aria-label": "Component guides",
                }}
              >
                <Menu.Item aria-keyshortcuts="Meta+K Control+K" onClick={() => setSearch(true)}>
                  <Icon name="search" /> Jump to…{" "}
                  <Kbd>
                    {clientRoute && /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K"}
                  </Kbd>
                </Menu.Item>
                <Menu.Separator />
                <Menu.LinkItem
                  closeOnClick
                  href={componentHref("AvatarBuilder")}
                  onClick={follow}
                  aria-current={route === "AvatarBuilder" ? "page" : undefined}
                >
                  Avatar builder
                  {route === "AvatarBuilder" && <Icon name="check" />}
                </Menu.LinkItem>
                {Object.entries(pages).map(([key, { label }]) => (
                  <Menu.LinkItem
                    closeOnClick
                    key={key}
                    href={pageHref(key)}
                    onClick={follow}
                    aria-current={key === route ? "page" : undefined}
                  >
                    {label}
                    {key === route && <Icon name="check" />}
                  </Menu.LinkItem>
                ))}
              </Menu.Popup>
            </Menu.Root>
            <a
              href={pageHref("install")}
              onClick={follow}
              className="cr cr-button"
              data-variant="outline"
            >
              <Icon name="download" /> Install
            </a>
          </nav>
        </header>
        <CommandPalette
          title="Jump to a component"
          placeholder="Search the box"
          items={commands}
          open={search}
          onOpenChange={setSearch}
          onSelect={({ id }) => navigate(componentHref(id))}
          empty="No matching components."
        />
        <main
          className="book-main"
          data-page={route}
          key={isComponentName(route) ? "reference" : route}
        >
          {route === "sampler" && <h1 className="cr-sr-only">Crayons component sampler</h1>}
          {route === "sampler" ? (
            <Toast.Provider>
              <Sampler picked={picked} />
            </Toast.Provider>
          ) : route === "studio" ? (
            <Postcard />
          ) : route === "install" ? (
            <Install />
          ) : route === "catalog" ? (
            <Catalog selection={selection} onSelect={setSelection} />
          ) : isComponentName(route) ? (
            <Suspense fallback={<Spinner label="Loading component" />}>
              <Reference name={route} />
            </Suspense>
          ) : (
            <Guide name={route} />
          )}
        </main>
        <footer className="book-footer">
          <a href={pageHref("sampler")} onClick={follow}>
            Crayons
          </a>
          <span>React components built for fun</span>
          <a href="https://github.com/elithrar/crayons.css">
            GitHub <Icon name="external" />
          </a>
        </footer>
      </div>
    </Crayons>
  );
}
