import { Tabs } from "crayons.css";
import "crayons.css/styles.css";

export default function Cassette() {
  return (
    <Tabs.Root sketchIn defaultValue="a">
      <Tabs.List aria-label="Cassette">
        <Tabs.Tab value="a">Side A</Tabs.Tab>
        <Tabs.Tab value="b">Side B</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="a">Pocket Parade</Tabs.Panel>
      <Tabs.Panel value="b">Rubber Band</Tabs.Panel>
    </Tabs.Root>
  );
}
