import { Dialog } from "crayons.css";
import "crayons.css/styles.css";

export default function GuestList() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Show the lineup</Dialog.Trigger>
      <Dialog.Popup>
        <Dialog.Title>Tonight’s lineup</Dialog.Title>
        <Dialog.Description>DJ Noodles opens for The Felt Tips.</Dialog.Description>
        <Dialog.Actions>
          <Dialog.Close>Got it!</Dialog.Close>
        </Dialog.Actions>
      </Dialog.Popup>
    </Dialog.Root>
  );
}
