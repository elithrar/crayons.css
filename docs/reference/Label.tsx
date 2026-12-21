import { useId } from "react";
import { Input, Label } from "crayons.css";
import "crayons.css/styles.css";

export default function Track() {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>Track name</Label>
      <Input id={id} placeholder="Bubble wrap boogie" />
    </div>
  );
}
