import { useState } from "react";
import {
  Accordion,
  Breadcrumbs,
  Icon,
  IconButton,
  Link,
  Pagination,
  Tabs,
  Toolbar,
} from "crayons.css";
import "crayons.css/styles.css";

export default function Navigation() {
  const [page, setPage] = useState(3);
  const [level, setLevel] = useState(5);
  return (
    <>
      <section>
        <h2>Tabs</h2>
        <Tabs.Root sketchIn defaultValue="music">
          <Tabs.List aria-label="Library">
            <Tabs.Tab value="music">Music</Tabs.Tab>
            <Tabs.Tab value="notes">Notes</Tabs.Tab>
            <Tabs.Tab value="mixes" disabled>
              Mixes
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="music">Three tracks on a tiny tape.</Tabs.Panel>
          <Tabs.Panel value="notes">Try a little less reverb.</Tabs.Panel>
        </Tabs.Root>
      </section>
      <section>
        <h2>Accordion</h2>
        <Accordion.Root>
          <Accordion.Item value="keys">
            <Accordion.Trigger>How do I move between headings?</Accordion.Trigger>
            <Accordion.Panel>
              Press Tab to move forward or Shift and Tab to move back.
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="open">
            <Accordion.Trigger>Can I open more than one?</Accordion.Trigger>
            <Accordion.Panel>Use the multiple prop to keep several panels open.</Accordion.Panel>
          </Accordion.Item>
        </Accordion.Root>
      </section>
      <section>
        <h2>Breadcrumbs</h2>
        <Breadcrumbs>
          <Link href="#sampler">Sampler</Link>
          <span aria-current="page">Navigation</span>
        </Breadcrumbs>
      </section>
      <section>
        <h2>Pagination</h2>
        <Pagination page={page} pageCount={12} onPageChange={setPage} />
        <output>Page {page} of 12</output>
      </section>
      <section>
        <h2>Toolbar</h2>
        <Toolbar.Root aria-label="Adjust level">
          <Toolbar.Group aria-label="Level">
            <Toolbar.Button
              disabled={level === 0}
              onClick={() => setLevel(level - 1)}
              render={<IconButton icon="minus" aria-label="Turn down" />}
            />
            <Toolbar.Button
              disabled={level === 10}
              onClick={() => setLevel(level + 1)}
              render={<IconButton icon="plus" aria-label="Turn up" />}
            />
          </Toolbar.Group>
          <Toolbar.Separator />
          <Toolbar.Button onClick={() => setLevel(5)}>
            <Icon name="undo" /> Reset
          </Toolbar.Button>
        </Toolbar.Root>
        <output>Level {level}</output>
      </section>
    </>
  );
}
