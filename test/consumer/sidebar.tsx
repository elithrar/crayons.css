import { useState, type MouseEvent } from "react";
import { Crayons, DirectionProvider, Heading, Input, Sidebar, TableOfContents } from "crayons.css";

export default function Navigation() {
  const params = new URLSearchParams(location.search);
  const [song, setSong] = useState("Intro");
  const [expanded, setExpanded] = useState(false);
  const [section, setSection] = useState("verse");
  const [filter, setFilter] = useState("");
  const titles = ["Intro", "Finale", "Pneumonoultramicroscopicsilicovolcanoconiosis"];
  const rtl = params.has("rtl");

  function jump(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const id = event.currentTarget.hash.slice(1);
    setSection(id);
    document.getElementById(id)?.focus();
  }

  return (
    <Crayons color="purple">
      <Heading level={1}>Rehearsal</Heading>
      <DirectionProvider direction={rtl ? "rtl" : "ltr"}>
        <Sidebar.Root
          label="Studio"
          mobile={params.has("inline") ? "inline" : "drawer"}
          mobileQuery={params.has("wide") ? "(max-width: 1200px)" : undefined}
          closeLabel="Close studio"
        >
          <Input
            type="search"
            aria-label="Filter tracks"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          />
          <Sidebar.Group label="Songs" collapsible>
            {titles
              .filter((title) => title.includes(filter))
              .map((title) => (
                <Sidebar.Link
                  key={title}
                  href={"#" + title}
                  current={title === song}
                  icon="wave"
                  onClick={(event) => {
                    event.preventDefault();
                    setSong(title);
                  }}
                >
                  {title}
                </Sidebar.Link>
              ))}
          </Sidebar.Group>
          <Sidebar.Group label="Notes" collapsible open={expanded} onOpenChange={setExpanded}>
            <Sidebar.Link
              href="#credits"
              target="_blank"
              onClick={(event) => event.preventDefault()}
            >
              Credits
            </Sidebar.Link>
          </Sidebar.Group>
          <Sidebar.Group label="Tools" color="green">
            <Sidebar.Link href="#export" download onClick={(event) => event.preventDefault()}>
              Export
            </Sidebar.Link>
          </Sidebar.Group>
        </Sidebar.Root>
      </DirectionProvider>
      <output aria-label="Selected song">{song}</output>
      <TableOfContents.Root>
        <TableOfContents.Link href="#verse" onClick={jump} current={section === "verse"}>
          Verse
        </TableOfContents.Link>
        <TableOfContents.Link href="#refrain" onClick={jump} current={section === "refrain"} nested>
          Refrain
        </TableOfContents.Link>
      </TableOfContents.Root>
      <Heading id="verse" tabIndex={-1}>
        Verse
      </Heading>
      <Heading id="refrain" tabIndex={-1}>
        Refrain
      </Heading>
    </Crayons>
  );
}
