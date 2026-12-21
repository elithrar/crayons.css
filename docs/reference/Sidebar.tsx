import { Sidebar } from "crayons.css";
import "crayons.css/styles.css";

export default function Sketchbook() {
  return (
    <Sidebar.Root label="Sketchbook" mobile="drawer">
      <Sidebar.Group label="Explore" collapsible>
        <Sidebar.Link href="/" icon="home">
          Sampler
        </Sidebar.Link>
        <Sidebar.Link href="/#studio" icon="mail">
          Postcard studio
        </Sidebar.Link>
        <Sidebar.Link href="/components/sidebar/" icon="menu" current>
          Sidebar
        </Sidebar.Link>
      </Sidebar.Group>
    </Sidebar.Root>
  );
}
