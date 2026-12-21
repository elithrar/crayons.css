import { Radio, RadioGroup } from "crayons.css";
import "crayons.css/styles.css";

export default function RecordingMode() {
  return (
    <RadioGroup aria-label="Recording mode" defaultValue="stereo">
      <Radio value="mono">Mono</Radio>
      <Radio value="stereo">Stereo</Radio>
      <Radio value="surround" disabled>
        Surround
      </Radio>
    </RadioGroup>
  );
}
