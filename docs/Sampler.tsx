import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  Field,
  Help,
  Highlight,
  Icon,
  IconButton,
  Input,
  Menu,
  Progress,
  SegmentedControl,
  Select,
  Separator,
  Slider,
  Sticker,
  Switch,
  Toast,
  ToggleButton,
  Tooltip,
  type CrayonColor,
  type StickerName,
} from "crayons.css";
import RadioPlayer from "./RadioPlayer.js";
import { tunes } from "./radio.js";

function Label({ href, name, sticker }: { href: string; name: string; sticker: StickerName }) {
  return (
    <h2 className="sample-label">
      <a href={href}>{name}</a>
      <Sticker name={sticker} size="1.22em" />
    </h2>
  );
}

export default function Sampler({ picked }: { picked?: CrayonColor }) {
  const [index, setIndex] = useState(0);
  const [title, setTitle] = useState(tunes[0]!.title);
  const [marked, setMarked] = useState(false);
  const [level, setLevel] = useState(72);
  const [size, setSize] = useState("Medium");
  const [doodles, setDoodles] = useState(true);
  const [tape, setTape] = useState(true);
  const { add } = Toast.useToastManager();

  function change(index: number) {
    setIndex(index);
    setTitle(tunes[index]!.title);
  }

  return (
    <div className="sampler" data-doodles={doodles} data-size={size}>
      <section className="sample-block sample-buttons">
        <Label href="#buttons" name="Buttons" sticker="star" />
        <div className="sample-row">
          <Button onClick={() => add({ title: "Well, that worked." })}>
            <Icon name="bolt" /> Press me
          </Button>
          <Dialog.Root>
            <Dialog.Trigger>
              <Icon name="help" />
              How to play
            </Dialog.Trigger>
            <Dialog.Popup>
              <Dialog.Title>Try the crayons</Dialog.Title>
              <Dialog.Description>
                While the music’s playing, try changing the track title or picking a different
                crayon. You can even take the tape off the player (it’ll stay put).
              </Dialog.Description>
              <Dialog.Actions>
                <Dialog.Close render={<Button />}>Got it!</Dialog.Close>
              </Dialog.Actions>
            </Dialog.Popup>
          </Dialog.Root>
        </div>
        <div className="sample-row sample-shortcuts">
          <ToggleButton color={picked ?? "pink"} pressed={marked} onPressedChange={setMarked}>
            <Icon name="heart" /> Favorite
          </ToggleButton>
          <Tooltip content="Previous tune">
            <IconButton
              variant="outline"
              icon="previous"
              aria-label="Previous tune"
              onClick={() => change((index + 2) % 3)}
            />
          </Tooltip>
          <Tooltip content="Next tune">
            <IconButton
              variant="solid"
              color={picked ?? "blue"}
              icon="next"
              aria-label="Next tune"
              onClick={() => change((index + 1) % 3)}
            />
          </Tooltip>
          <Help label="Button sizes">
            These buttons use the default size (md), but you can also pass sm or lg.
          </Help>
        </div>
      </section>

      <Card tape={tape} className="sample-player">
        <Sticker className="music-note" name="note" size={48} />
        <RadioPlayer index={index} change={change} title={title} color={picked ?? "red"} />
      </Card>

      <section className="sample-block sample-fields">
        <Label href="#forms" name="Fields" sticker="zigzag" />
        <Field label="Track title">
          <Input value={title} maxLength={22} onChange={(e) => setTitle(e.target.value)} />
        </Field>
        <Field label="Tune">
          <Select.Root
            value={index}
            onValueChange={(value) => {
              if (value != null) change(value);
            }}
            items={tunes.map((t, i) => ({ value: i, label: t.title }))}
          >
            <Select.Trigger />
            <Select.Popup positionerProps={{ role: "region", "aria-label": "Tune choices" }}>
              {tunes.map((track, i) => (
                <Select.Item key={track.title} value={i}>
                  {track.title}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
        </Field>
      </section>

      <Separator className="sample-rule" />

      <section className="sample-block sample-controls">
        <Label href="#controls" name="Controls" sticker="bolt" />
        <Slider
          sketchIn
          label="Ink level"
          format={{ style: "unit", unit: "percent" }}
          showValue
          value={level}
          onValueChange={setLevel}
          color={picked ?? "blue"}
        />
        <div className="sample-row">
          <Checkbox sketchIn checked={doodles} onCheckedChange={setDoodles}>
            Doodles
          </Checkbox>
          <Switch color={picked ?? "green"} checked={tape} onCheckedChange={setTape}>
            Tape
          </Switch>
        </div>
        <SegmentedControl
          sketchIn
          aria-label="Doodle size"
          value={size}
          onValueChange={setSize}
          disabled={!doodles}
          options={["Small", "Medium", "Large"].map((value) => ({ label: value, value }))}
        />
      </section>

      <section className="sample-block sample-menus">
        <Label href="#menus" name="Menus &amp; overlays" sticker="heart" />
        <div className="sample-row">
          <Menu.Root>
            <Menu.Trigger>
              <Icon name="list" /> Songs
            </Menu.Trigger>
            <Menu.Popup positionerProps={{ role: "region", "aria-label": "Song actions" }}>
              <Menu.Group>
                <Menu.GroupLabel>Crayons Radio</Menu.GroupLabel>
                {tunes.map((t, i) => (
                  <Menu.Item key={t.title} onClick={() => change(i)}>
                    {t.title}
                    {index === i && <Icon name="check" />}
                  </Menu.Item>
                ))}
              </Menu.Group>
              <Menu.Separator />
              <Menu.CheckboxItem checked={marked} onCheckedChange={setMarked}>
                Favorite
              </Menu.CheckboxItem>
            </Menu.Popup>
          </Menu.Root>
          <Button variant="outline" onClick={() => add({ title: "Toast, as requested." })}>
            Show toast
          </Button>
        </div>
        <div className="sample-row">
          <Tooltip content="Tab works, too.">
            <Button variant="ghost">Hover here</Button>
          </Tooltip>
          <Sticker className="sample-pointer" name="arrow" size={54} />
          <Help label="What's this?">
            If you’ve ever tried hovering over a tooltip on your phone, you’ll know why I like these
            little popovers.
          </Help>
        </div>
      </section>

      <section className="sample-block sample-feedback">
        <Label href="#feedback" name="Feedback" sticker="sparkle" />
        <Progress
          sketchIn
          label="Ink remaining"
          value={level}
          showValue
          color={picked ?? "purple"}
        />
        <div className="sample-row">
          <Badge color="green">
            <Icon name="check" /> Ready
          </Badge>
          <Badge color="pink">New</Badge>
          <Badge color="blue">Draft</Badge>
          <Badge color="orange">Busy</Badge>
        </div>
        <a className="studio-link" href="#studio">
          <Sticker name="planet" size={50} />
          <Highlight>Make a postcard</Highlight>
          <Icon name="arrow-right" />
        </a>
      </section>
    </div>
  );
}
