import { Collapsible, Highlight } from "crayons.css";
import "crayons.css/styles.css";

export default function SecretTrack() {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger>One more song?</Collapsible.Trigger>
      <Collapsible.Panel>
        Track 13 is <Highlight>Kitchen Disco</Highlight>. We recorded it with a whisk.
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
