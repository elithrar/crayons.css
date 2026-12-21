import { useRef, useState } from "react";
import {
  Button,
  ButtonGroup,
  Field,
  Fieldset,
  Form,
  IconButton,
  Input,
  InputGroup,
  NumberField,
  Textarea,
  Select,
  Combobox,
} from "crayons.css";
import "crayons.css/styles.css";

const instruments = [
  "Accordion",
  "Acoustic guitar",
  "Celesta",
  "Drums",
  "Piano",
  "Saxophone",
  "Trumpet",
];
const formats = [
  { value: "wav", label: "Wave" },
  { value: "flac", label: "FLAC" },
  { value: "mp3", label: "MP3" },
];

export default function Fields() {
  const [result, setResult] = useState("");
  const [filename, setFilename] = useState("First take");
  const filenameInput = useRef<HTMLInputElement>(null);
  const [cover, setCover] = useState("");
  return (
    <>
      <section>
        <h2>Validation</h2>
        <Form<{ band: string }>
          onFormSubmit={(values) => setResult("Ready to record " + values.band)}
          onReset={() => setResult("")}
        >
          <Field
            name="band"
            label="Band name"
            description="At least three letters."
            validate={(value) =>
              typeof value === "string" && value.trim().length >= 3
                ? null
                : "Try a longer band name."
            }
          >
            <Input placeholder="The Felt Tips" onValueChange={() => setResult("")} />
          </Field>
          <ButtonGroup aria-label="Band name">
            <Button type="submit">Check name</Button>
            <Button type="reset" variant="outline">
              Reset
            </Button>
          </ButtonGroup>
        </Form>
        <output>{result}</output>
      </section>
      <section>
        <h2>Multiline text</h2>
        <Field label="Sleeve notes" description="Who played what?">
          <Textarea rows={3} placeholder="Willow on the saxophone…" />
        </Field>
      </section>
      <section>
        <h2>Numbers</h2>
        <Field label="Tempo" description="Between 60 and 180 beats per minute.">
          <NumberField min={60} max={180} defaultValue={114} />
        </Field>
      </section>
      <section>
        <h2>Select</h2>
        <Field label="Audio format">
          <Select.Root items={formats} defaultValue="flac">
            <Select.Trigger placeholder="Choose a format" />
            <Select.Popup positionerProps={{ role: "region", "aria-label": "File formats" }}>
              {formats.map((item) => (
                <Select.Item key={item.value} value={item.value}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
        </Field>
      </section>
      <section>
        <h2>Searchable options</h2>
        <Field label="Instrument">
          <Combobox.Root items={instruments}>
            <Combobox.Input placeholder="Try “piano”" />
            <Combobox.Popup positionerProps={{ role: "region", "aria-label": "Instruments" }}>
              <Combobox.Empty>No matching instruments.</Combobox.Empty>
              <Combobox.List>
                {(item: string) => (
                  <Combobox.Item key={item} value={item}>
                    {item}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>
        </Field>
      </section>
      <section>
        <h2>Multiple selections</h2>
        <Field label="Band lineup" description="Use Backspace to remove the last part.">
          <Combobox.Root multiple items={instruments} defaultValue={["Drums", "Piano"]}>
            <Combobox.Chips placeholder="Add a part">
              {(name) => (
                <Combobox.Chip key={name} removeLabel={"Remove " + name}>
                  {name}
                </Combobox.Chip>
              )}
            </Combobox.Chips>
            <Combobox.Popup positionerProps={{ role: "region", "aria-label": "Band members" }}>
              <Combobox.Empty>No matching parts.</Combobox.Empty>
              <Combobox.List>
                {(item: string) => (
                  <Combobox.Item key={item} value={item}>
                    {item}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>
        </Field>
      </section>
      <section>
        <h2>Field groups</h2>
        <Fieldset legend="Liner notes">
          <Field label="Producer">
            <Input defaultValue="Fern" />
          </Field>
          <Field label="Recording room">
            <Input defaultValue="Studio 2" disabled />
          </Field>
        </Fieldset>
      </section>
      <section>
        <h2>Input group</h2>
        <Field label="Mix filename" description="The .wav extension is added for you.">
          <InputGroup>
            <Input ref={filenameInput} value={filename} onValueChange={setFilename} />
            <span aria-hidden="true">.wav</span>
            <IconButton
              icon="close"
              size="sm"
              aria-label="Clear filename"
              disabled={!filename}
              onClick={() => {
                setFilename("");
                filenameInput.current?.focus();
              }}
            />
          </InputGroup>
        </Field>
      </section>
      <section>
        <h2>File picker</h2>
        <Field label="Cover art" description={cover || "This example only reads the filename."}>
          <Input
            type="file"
            accept="image/*"
            onChange={(event) => setCover(event.currentTarget.files?.[0]?.name ?? "")}
          />
        </Field>
      </section>
    </>
  );
}
