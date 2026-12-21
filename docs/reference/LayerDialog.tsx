import { useState } from "react";
import { Button, Checkbox, LayerDialog } from "crayons.css";
import "crayons.css/styles.css";

const sounds = ["Claps", "Synth", "Cowbell", "Bass", "Kazoo", "Snare", "Shaker", "Trumpet"];

export default function Mixer() {
  const [mix, setMix] = useState(["Bass", "Claps"]);
  const [draft, setDraft] = useState(mix);
  return (
    <LayerDialog.Root
      onOpenChange={(open) => {
        if (open) setDraft(mix);
      }}
    >
      <LayerDialog.Trigger>Edit mix · {mix.length} on</LayerDialog.Trigger>
      <LayerDialog.Popup
        title="Edit mix"
        description="Pick the sounds you want to hear."
        actions={
          <>
            <LayerDialog.Close>Cancel</LayerDialog.Close>
            <LayerDialog.Close render={<Button />} onClick={() => setMix(draft)}>
              Save mix
            </LayerDialog.Close>
          </>
        }
      >
        <div style={{ display: "grid", gap: "1rem" }}>
          {sounds.map((sound) => (
            <Checkbox
              key={sound}
              checked={draft.includes(sound)}
              onCheckedChange={(checked) =>
                setDraft(checked ? [...draft, sound] : draft.filter((item) => item !== sound))
              }
            >
              {sound}
            </Checkbox>
          ))}
        </div>
      </LayerDialog.Popup>
    </LayerDialog.Root>
  );
}
