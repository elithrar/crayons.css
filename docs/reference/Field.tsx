import { useState } from "react";
import { Field, Input } from "crayons.css";
import "crayons.css/styles.css";

export default function BandName() {
  const [name, setName] = useState("");
  return (
    <Field
      label="Band name"
      description="Use three or more letters."
      error={name && name.trim().length < 3 ? "A little longer, please." : null}
    >
      <Input placeholder="The Felt Tips" value={name} onValueChange={setName} />
    </Field>
  );
}
