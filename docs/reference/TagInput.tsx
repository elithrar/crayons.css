import { TagInput } from "crayons.css";
import "crayons.css/styles.css";

export default function Instruments() {
  return (
    <TagInput
      label="In the band"
      name="parts"
      defaultValue={["Bass", "Kazoo"]}
      placeholder="Add a part"
      description="Press Enter or paste a list separated by commas."
      maxTags={5}
    />
  );
}
