import { Field, SensitiveInput } from "crayons.css";
import "crayons.css/styles.css";

export default function Passcode() {
  return (
    <Field label="Backstage code">
      <SensitiveInput defaultValue="extra-kazoos" autoComplete="off" />
    </Field>
  );
}
