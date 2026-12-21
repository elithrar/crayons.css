import { createRoot } from "react-dom/client";
import { StrictMode, useEffect, useRef, useState } from "react";
import {
  AudioPlayer,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  Crayons,
  Dialog,
  DirectionProvider,
  Drawer,
  Field,
  Fieldset,
  Form,
  IconButton,
  Input,
  Menu,
  NumberField,
  Radio,
  RadioGroup,
  Select,
  Slider,
  Switch,
  Textarea,
  Toast,
  Tooltip,
  type AudioPlayerLabels,
  type CrayonColor,
} from "crayons.css";
import "crayons.css/styles.css";
import { song } from "../../docs/radio.js";
import Portraits from "./avatar.js";
import ExtraFields from "./extra-fields.js";
import Calendar from "./date-picker.js";
import Navigation from "./sidebar.js";
import Social from "./social.js";

function Practice() {
  const [color, setColor] = useState<CrayonColor>();
  const field = useRef<HTMLInputElement>(null);
  const [preventReset, setPreventReset] = useState(false);
  return (
    <Crayons color="purple">
      <ButtonGroup aria-label="Appearance">
        <Button onClick={() => setColor("red")}>Use red</Button>
        <Button onClick={() => setColor("green")}>Use green</Button>
        <Button onClick={() => setColor(undefined)}>Inherit</Button>
        <Button onClick={() => field.current?.focus()}>Focus song</Button>
      </ButtonGroup>

      <Card color={color}>
        <Form
          onReset={(event) => {
            if (preventReset) event.preventDefault();
          }}
        >
          <Field label="Song" description="Give your track a name">
            <Input ref={field} name="song" id="title" />
          </Field>
          <Field label="Notes">
            <Textarea name="notes" />
          </Field>
          <Field label="Takes">
            <NumberField name="takes" min={1} max={3} defaultValue={2} />
          </Field>
          <Slider label="Tempo" name="tempo" min={60} max={160} defaultValue={80} />
          <Checkbox name="keep" value="yes">
            Keep the beat
          </Checkbox>
          <Switch name="monitor" value="yes" defaultChecked>
            Monitor
          </Switch>
          <RadioGroup name="mix" aria-label="Output" defaultValue="mono">
            <Radio value="mono">Mono</Radio>
            <Radio value="stereo">Stereo</Radio>
          </RadioGroup>
          <Button aria-pressed={preventReset} onClick={() => setPreventReset(!preventReset)}>
            Lock reset
          </Button>
          <Button type="reset">Reset</Button>
        </Form>
        <p id="help-note">Wears out the tape.</p>
        <Tooltip content="Fast forward">
          <IconButton icon="next" aria-label="Skip" aria-describedby="help-note" />
        </Tooltip>
        <Menu.Root>
          <Menu.Trigger>Track</Menu.Trigger>
          <Menu.Popup>
            <Menu.Item>Normal</Menu.Item>
            <Menu.Item disabled>Solo</Menu.Item>
          </Menu.Popup>
        </Menu.Root>
        <Fieldset legend="Archived" disabled>
          <Field label="Original">
            <Input defaultValue="Read only" />
          </Field>
          <Checkbox>Archived beat</Checkbox>
          <Switch>Archived mix</Switch>
          <RadioGroup aria-label="Channel">
            <Radio value="archive">Archived radio</Radio>
          </RadioGroup>
          <Slider label="Archived tempo" defaultValue={75} />
          <Select.Root>
            <Select.Trigger aria-label="Archived format" />
            <Select.Popup>
              <Select.Item value="wav">Wave</Select.Item>
            </Select.Popup>
          </Select.Root>
        </Fieldset>
      </Card>
    </Crayons>
  );
}

const french: AudioPlayerLabels = {
  play: "Lire",
  pause: "Mettre en pause",
  repeat: "Répéter",
  volume: "Volume sonore",
  mute: "Couper le son",
  seek: "Position",
  seekValue: (position, duration) => Math.floor(position) + " sur " + Math.floor(duration) + " s",
  playbackError: "Lecture impossible.",
};

function Recording({ localized = false }: { localized?: boolean }) {
  const [src, setSrc] = useState<string>();
  const [color, setColor] = useState<CrayonColor>();
  const [visible, setVisible] = useState(true);
  const [ended, setEnded] = useState(0);
  useEffect(
    () => () => {
      if (src) URL.revokeObjectURL(src);
    },
    [src],
  );
  return (
    <>
      <Button
        onClick={() => {
          setSrc(URL.createObjectURL(song(0)));
        }}
      >
        Load recording
      </Button>
      <Button onClick={() => setColor(color ? undefined : "blue")}>Change color</Button>
      <Button onClick={() => setVisible(false)}>Remove</Button>
      {visible && (
        <AudioPlayer
          src={src ?? "data:audio/wav;base64,AQID"}
          title="Practice"
          color={color}
          lang={localized ? "fr" : "en"}
          labels={localized ? french : undefined}
          onTrackEnd={() => setEnded((count) => count + 1)}
          captions={src ? { src: "/practice.vtt", srcLang: "en", label: "English" } : undefined}
        />
      )}
      <output aria-label="Tracks completed">{ended}</output>
    </>
  );
}

function Modeless() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Button onClick={() => setCount(count + 1)}>Score {count}</Button>
      <Dialog.Root modal={false} disablePointerDismissal>
        <Dialog.Trigger>Dialog</Dialog.Trigger>
        <Dialog.Popup>
          <Dialog.Title>Song notes</Dialog.Title>
          <Dialog.Close>Done</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Root>
      <Drawer.Root modal={false} disablePointerDismissal>
        <Drawer.Trigger>Drawer</Drawer.Trigger>
        <Drawer.Popup>
          <Drawer.Title>Song notes</Drawer.Title>
          <Drawer.Close>Done</Drawer.Close>
        </Drawer.Popup>
      </Drawer.Root>
    </>
  );
}

function Motion() {
  const [saving, setSaving] = useState(false);
  return (
    <ButtonGroup>
      <Button loading={saving} onClick={() => setSaving(true)}>
        Save
      </Button>
      <Menu.Root>
        <Menu.Trigger>Playback</Menu.Trigger>
        <Menu.Popup>
          <Menu.CheckboxItem>Repeat the entire recording</Menu.CheckboxItem>
        </Menu.Popup>
      </Menu.Root>
      <Select.Root multiple>
        <Select.Trigger aria-label="Tracks" placeholder="Tracks" />
        <Select.Popup width="content">
          <Select.Item value="drums">Drums and percussion</Select.Item>
        </Select.Popup>
      </Select.Root>
    </ButtonGroup>
  );
}

function Queue() {
  const { add } = Toast.useToastManager();
  const take = useRef(0);
  return (
    <Button
      onClick={() => {
        take.current += 1;
        add({ title: "Take " + take.current, description: "The recording is ready to play." });
      }}
    >
      Queue a take
    </Button>
  );
}

function Example() {
  switch (location.hash) {
    case "#portraits":
      return <Portraits />;
    case "#extra-fields":
      return <ExtraFields />;
    case "#date-picker":
      return <Calendar />;
    case "#sidebar":
      return <Navigation />;
    case "#social":
      return <Social />;
    case "#motion":
      return <Motion />;
    case "#queue":
      return (
        <Toast.Provider timeout={0} limit={location.search === "?single" ? 1 : undefined}>
          <Queue />
        </Toast.Provider>
      );
    case "#audio":
      return <Recording />;
    case "#fr":
      return <Recording localized />;
    case "#modeless":
      return <Modeless />;
    default:
      return <Practice />;
  }
}

const direction = location.hash === "#rtl" ? "rtl" : "ltr";
document.documentElement.dir = direction;
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DirectionProvider direction={direction}>
      <Example />
    </DirectionProvider>
  </StrictMode>,
);
