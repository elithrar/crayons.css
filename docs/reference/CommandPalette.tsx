import { useState } from "react";
import { Button, CommandPalette, type CommandItem } from "crayons.css";
import "crayons.css/styles.css";

const commands = [
  { id: "clap", label: "Clap twice", icon: "bolt", keywords: ["hands"] },
  { id: "solo", label: "Take a solo", icon: "microphone", disabled: true },
  { id: "bell", label: "More cowbell", icon: "star", description: "The band agrees." },
] satisfies CommandItem[];

export default function Bandleader() {
  const [cue, setCue] = useState("Waiting for a cue");
  return (
    <div>
      <CommandPalette
        title="Cue the band"
        trigger={<Button>Choose a cue</Button>}
        items={commands}
        onSelect={(item) => setCue(item.label)}
        placeholder="Find a cue"
      />
      <p>
        <output>{cue}</output>
      </p>
    </div>
  );
}
