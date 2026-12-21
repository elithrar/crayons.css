import { useState } from "react";
import { Button, Field, Fieldset, Form, SensitiveInput, TagInput } from "crayons.css";

export default function ExtraFields() {
  const [tags, setTags] = useState(["Tea"]);
  const [submitted, setSubmitted] = useState("");
  const [cancel, setCancel] = useState(true);
  const inline = new URLSearchParams(location.search).has("inline");
  const extras = (
    <TagInput
      label="Extras"
      name="extra"
      form={inline ? undefined : "extras"}
      required
      maxTags={2}
      defaultValue={["Oats"]}
    />
  );
  return (
    <>
      <button type="button" onClick={() => setCancel(!cancel)}>
        Allow reset
      </button>
      <Form
        id="extras"
        onFormSubmit={(data) => setSubmitted(JSON.stringify(data))}
        onReset={(e) => {
          if (cancel) e.preventDefault();
        }}
      >
        <Field label="Secret">
          <SensitiveInput name="code" defaultValue="paints" />
        </Field>
        <TagInput
          label="Drinks"
          name="drink"
          value={tags}
          onValueChange={setTags}
          maxTags={3}
          validate={(v) => (v.includes("!") ? "Letters only" : null)}
        />
        <Fieldset legend="Sold out" disabled>
          <TagInput label="Snacks" name="snack" defaultValue={["Cookies"]} />
          <Field label="Sold out code">
            <SensitiveInput defaultValue="vanilla" name="sold" />
          </Field>
        </Fieldset>
        <TagInput label="Fixed" readOnly name="fixed" defaultValue={["Milk"]} />
        {inline && extras}
        <Button type="submit">Save order</Button>
        <output aria-label="Order">{submitted}</output>
        <Button type="reset">Clear fields</Button>
      </Form>
      {!inline && extras}
    </>
  );
}
