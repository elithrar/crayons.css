import { Accordion, Heading } from "crayons.css";
import "crayons.css/styles.css";

export default function GigNotes() {
  return (
    <>
      <Heading>Gig notes</Heading>
      <Accordion.Root defaultValue={["where"]} multiple>
        <Accordion.Item value="where">
          <Accordion.Trigger>Where’s the show?</Accordion.Trigger>
          <Accordion.Panel>In the garage, next to the bikes.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="when">
          <Accordion.Trigger>What time?</Accordion.Trigger>
          <Accordion.Panel>Right after dinner.</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    </>
  );
}
