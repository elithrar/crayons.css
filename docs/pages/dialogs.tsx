import { useState } from "react";
import {
  AlertDialog,
  Button,
  Dialog,
  Drawer,
  Field,
  Icon,
  Input,
  SegmentedControl,
  Slider,
  type DrawerSide,
} from "crayons.css";
import "crayons.css/styles.css";

const edges = [
  { value: "left", label: "Left" },
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "right", label: "Right" },
] as const;

export default function Dialogs() {
  const [name, setName] = useState("Pocket Parade");
  const [draft, setDraft] = useState(name);
  const [removed, setRemoved] = useState(false);
  const [edge, setEdge] = useState<DrawerSide>("bottom");
  const [voice, setVoice] = useState(75);
  const [band, setBand] = useState(55);
  return (
    <>
      <section>
        <h2>Dialog</h2>
        <Dialog.Root
          onOpenChange={(open) => {
            if (open) setDraft(name);
          }}
        >
          <Dialog.Trigger>
            <Icon name="pencil" />
            Rename
          </Dialog.Trigger>
          <Dialog.Popup>
            <Dialog.Title>Rename track</Dialog.Title>
            <Dialog.Description>Choose a new title for this mix.</Dialog.Description>
            <Field label="New title">
              <Input value={draft} onValueChange={setDraft} maxLength={48} />
            </Field>
            <Dialog.Actions>
              <Dialog.Close>Cancel</Dialog.Close>
              <Dialog.Close
                disabled={!draft.trim()}
                render={<Button />}
                onClick={() => setName(draft.trim())}
              >
                Save
              </Dialog.Close>
            </Dialog.Actions>
          </Dialog.Popup>
        </Dialog.Root>
        <output aria-label="Track title">{name}</output>
      </section>
      <section>
        <h2>Alert dialog</h2>
        <AlertDialog.Root color="red">
          <AlertDialog.Trigger disabled={removed}>Remove track</AlertDialog.Trigger>
          <AlertDialog.Popup>
            <AlertDialog.Title>Remove “{name}”?</AlertDialog.Title>
            <AlertDialog.Description>
              You can undo this change in the example.
            </AlertDialog.Description>
            <AlertDialog.Actions>
              <AlertDialog.Close>Cancel</AlertDialog.Close>
              <AlertDialog.Close render={<Button />} onClick={() => setRemoved(true)}>
                Remove
              </AlertDialog.Close>
            </AlertDialog.Actions>
          </AlertDialog.Popup>
        </AlertDialog.Root>
        {removed && <Button onClick={() => setRemoved(false)}>Undo</Button>}
      </section>
      <section>
        <h2>Drawer</h2>
        <SegmentedControl
          aria-label="Drawer edge"
          options={edges}
          value={edge}
          onValueChange={setEdge}
        />
        <Drawer.Root side={edge}>
          <Drawer.Trigger>
            <Icon name="wave" />
            Open mixer
          </Drawer.Trigger>
          <Drawer.Popup>
            <Drawer.Title>Monitor levels</Drawer.Title>
            <Drawer.Description>
              Adjust the balance, then drag the handle to close.
            </Drawer.Description>
            <Slider label="Vocals" value={voice} onValueChange={setVoice} showValue />
            <Slider label="Band" color="blue" value={band} onValueChange={setBand} showValue />
            <Drawer.Actions>
              <Drawer.Close render={<Button />}>Done</Drawer.Close>
            </Drawer.Actions>
          </Drawer.Popup>
        </Drawer.Root>
        <output aria-label="Monitor levels">
          Vocals {voice} · Band {band}
        </output>
      </section>
    </>
  );
}
