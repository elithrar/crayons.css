import { useState } from "react";
import { AlertDialog, Button } from "crayons.css";
import "crayons.css/styles.css";

export default function DeleteTake() {
  const [removed, setRemoved] = useState(false);
  const action = removed ? "Restore" : "Remove";

  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>{action} take 3</AlertDialog.Trigger>
      <AlertDialog.Popup>
        <AlertDialog.Title>{action} take 3?</AlertDialog.Title>
        <AlertDialog.Description>
          {removed ? "It will rejoin the mix." : "You can restore it later."}
        </AlertDialog.Description>
        <AlertDialog.Actions>
          <AlertDialog.Close>Cancel</AlertDialog.Close>
          <AlertDialog.Close
            render={<Button color={removed ? "green" : "red"} />}
            onClick={() => setRemoved(!removed)}
          >
            {action}
          </AlertDialog.Close>
        </AlertDialog.Actions>
      </AlertDialog.Popup>
    </AlertDialog.Root>
  );
}
