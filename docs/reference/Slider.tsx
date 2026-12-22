import { Slider } from "crayons.css";
import "crayons.css/styles.css";

export default function LoopPoints() {
  return (
    <Slider
      label="Loop points"
      sketchIn
      thumbLabels={["Start", "End"]}
      minStepsBetweenValues={1}
      defaultValue={[8, 24]}
      max={32}
      showValue
    />
  );
}
