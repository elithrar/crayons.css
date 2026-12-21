import { useState } from "react";
import { Button, Field, Form, Input } from "crayons.css";
import "crayons.css/styles.css";

export default function SignUp() {
  const [guest, setGuest] = useState("");
  return (
    <Form<{ guest: string }>
      onFormSubmit={(values) => setGuest(values.guest)}
      style={{ display: "grid", gap: "1rem", justifyItems: "start" }}
    >
      <Field name="guest" label="Stage name">
        <Input required placeholder="DJ Noodles" onValueChange={() => setGuest("")} />
      </Field>
      <Button type="submit">Join the lineup</Button>
      <output>{guest && "Up next, " + guest + "!"}</output>
    </Form>
  );
}
