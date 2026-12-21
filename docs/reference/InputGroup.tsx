import { useRef, useState } from "react";
import { Field, Icon, IconButton, Input, InputGroup } from "crayons.css";
import "crayons.css/styles.css";

export default function FindSong() {
  const [query, setQuery] = useState("Parade");
  const input = useRef<HTMLInputElement>(null);
  return (
    <Field label="Song search">
      <InputGroup>
        <Icon name="search" />
        <Input ref={input} value={query} onValueChange={setQuery} />
        <IconButton
          icon="close"
          aria-label="Clear search"
          disabled={!query}
          onClick={() => {
            setQuery("");
            input.current?.focus();
          }}
        />
      </InputGroup>
    </Field>
  );
}
