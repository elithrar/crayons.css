import { Field, NumberField } from "crayons.css";
import "crayons.css/styles.css";

export default function Tempo() {
  return (
    <Field label="Tempo" description="Beats per minute">
      <NumberField min={60} max={180} step={5} defaultValue={115} />
    </Field>
  );
}
