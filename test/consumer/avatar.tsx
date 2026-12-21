import { useState } from "react";
import {
  AvatarBuilder,
  AvatarPortrait,
  Button,
  Fieldset,
  Form,
  type AvatarDesign,
} from "crayons.css";

export default function Portraits() {
  const [design, setDesign] = useState<Partial<AvatarDesign>>({ hair: "buzz" });
  const [locked, setLocked] = useState(false);
  const [failure, setFailure] = useState("");
  const [sent, setSent] = useState("");

  return (
    <Form onFormSubmit={(values) => setSent(JSON.stringify(values))}>
      <AvatarPortrait alt="Saved portrait" value={design} />
      <AvatarBuilder
        aria-label="Profile"
        value={design}
        onValueChange={setDesign}
        onExportError={(error, format) => {
          if (error instanceof Error) setFailure(format);
        }}
      />
      <output aria-label="Failed format">{failure}</output>
      <Button onClick={() => setDesign({ face: "angular" })}>Load another profile</Button>
      <Button onClick={() => setLocked(!locked)}>Lock guest</Button>
      <Fieldset legend="Guest" disabled={locked}>
        <AvatarBuilder aria-label="Guest portrait" defaultValue={{ face: "square" }} />
      </Fieldset>
      <Button type="reset">Reset portraits</Button>
      <Button type="submit">Save form</Button>
      <output aria-label="Form data">{sent}</output>
    </Form>
  );
}
