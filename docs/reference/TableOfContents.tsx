import { useState, type MouseEvent } from "react";
import { Heading, TableOfContents, Text } from "crayons.css";
import "crayons.css/styles.css";

export default function SetList() {
  const [section, setSection] = useState("intro");

  function jump(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    const id = event.currentTarget.hash.slice(1);
    setSection(id);
    document.getElementById(id)?.focus();
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem" }}>
      <TableOfContents.Root label="Set list" style={{ width: "fit-content" }}>
        <TableOfContents.Link href="#intro" current={section === "intro"} onClick={jump}>
          Intro
        </TableOfContents.Link>
        <TableOfContents.Link href="#encore" current={section === "encore"} onClick={jump}>
          Encore
        </TableOfContents.Link>
      </TableOfContents.Root>
      <div style={{ display: "grid", gap: "0.4rem" }}>
        <Heading id="intro" tabIndex={-1}>
          Intro
        </Heading>
        <Text>Two claps and a kazoo.</Text>
        <Heading id="encore" tabIndex={-1}>
          Encore
        </Heading>
        <Text>Bring back the kazoo.</Text>
      </div>
    </div>
  );
}
