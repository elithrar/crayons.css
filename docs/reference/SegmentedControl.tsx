import { SegmentedControl } from "crayons.css";
import "crayons.css/styles.css";

export default function BeatLength() {
  return (
    <SegmentedControl
      sketchIn
      aria-label="Beats per bar"
      defaultValue="four"
      options={[
        { value: "two", label: "2/4" },
        { value: "three", label: "3/4" },
        { value: "four", label: "4/4" },
      ]}
    />
  );
}
