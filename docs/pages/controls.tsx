import { useState } from "react";
import {
  Checkbox,
  CheckboxGroup,
  DirectionProvider,
  Switch,
  Slider,
  Radio,
  RadioGroup,
  SegmentedControl,
} from "crayons.css";
import "crayons.css/styles.css";

export default function Controls() {
  const [level, setLevel] = useState(68);
  const [tracks, setTracks] = useState(["Drums", "Bass"]);
  const names = ["Drums", "Bass", "Piano"];
  return (
    <>
      <section>
        <h2>Slider</h2>
        <Slider label="Playback level" sketchIn showValue value={level} onValueChange={setLevel} />
        <Slider label="Disabled" showValue value={level} disabled />
      </section>
      <section>
        <h2>Range</h2>
        <Slider
          label="Loop points"
          sketchIn
          color="blue"
          showValue
          defaultValue={[12, 66]}
          minStepsBetweenValues={1}
          thumbLabels={["Start", "End"]}
        />
      </section>
      <section>
        <h2>Vertical sliders</h2>
        <div className="example-row">
          {(["red", "green", "purple"] as const).map((name, index) => (
            <Slider
              key={name}
              color={name}
              orientation="vertical"
              sketchIn
              showValue
              label={name}
              defaultValue={30 + index * 24}
            />
          ))}
        </div>
      </section>
      <section>
        <h2>Checkbox group</h2>
        <Checkbox
          checked={tracks.length === names.length}
          indeterminate={tracks.length > 0 && tracks.length < names.length}
          onCheckedChange={(next) => setTracks(next ? names : [])}
        >
          All tracks
        </Checkbox>
        <CheckboxGroup value={tracks} onValueChange={setTracks} aria-label="Tracks">
          {names.map((name) => (
            <Checkbox key={name} value={name} sketchIn>
              {name}
            </Checkbox>
          ))}
        </CheckboxGroup>
      </section>
      <section>
        <h2>Radio group</h2>
        <RadioGroup defaultValue="Stereo" aria-label="Output">
          <Radio value="Mono">Mono</Radio>
          <Radio value="Stereo">Stereo</Radio>
          <Radio value="Surround" disabled>
            Surround
          </Radio>
        </RadioGroup>
        <Switch defaultChecked color="green">
          Headphone mix
        </Switch>
      </section>
      <section>
        <h2>Segmented control</h2>
        <SegmentedControl
          sketchIn
          defaultValue="notes"
          aria-label="Display"
          options={[
            { value: "notes", label: "Notes" },
            { value: "keys", label: "Keys" },
            { value: "both", label: "Both" },
          ]}
        />
      </section>
      <section>
        <h2>Right to left</h2>
        <DirectionProvider direction="rtl">
          <Slider
            dir="rtl"
            sketchIn
            lang="ar"
            label="مستوى الصوت"
            defaultValue={40}
            color="teal"
            showValue
          />
        </DirectionProvider>
        <p>With the slider running right to left, the left arrow turns the volume up.</p>
      </section>
    </>
  );
}
