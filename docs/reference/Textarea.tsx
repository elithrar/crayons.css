import { useState } from "react";
import { Field, Textarea } from "crayons.css";
import "crayons.css/styles.css";

export default function LinerNotes() {
  const [notes, setNotes] = useState("");
  return (
    <Field label="Liner notes" description={notes.length + " of 140 characters"}>
      <Textarea
        rows={3}
        maxLength={140}
        placeholder="With thanks to…"
        value={notes}
        onChange={(event) => setNotes(event.currentTarget.value)}
      />
    </Field>
  );
}
