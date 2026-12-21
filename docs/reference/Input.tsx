import { Field, Input } from "crayons.css";
import "crayons.css/styles.css";

export default function TrackName() {
  return (
    <Field label="Track title">
      <Input name="title" defaultValue="Rubber Band" maxLength={48} />
    </Field>
  );
}
