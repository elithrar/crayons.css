import { createRef } from "react";
import {
  AudioPlayer,
  Autocomplete,
  AvatarBuilder,
  AvatarPortrait,
  type AvatarDesign,
  CommandPalette,
  ClipboardText,
  Collapsible,
  DatePicker,
  Flow,
  Grid,
  LayerDialog,
  SensitiveInput,
  Sidebar,
  TagInput,
  Button,
  Checkbox,
  CodeBlock,
  ColorPicker,
  Combobox,
  CopyButton,
  Crayons,
  Drawer,
  Field,
  Form,
  Icon,
  IconButton,
  Input,
  Meter,
  NumberField,
  Progress,
  SegmentedControl,
  Select,
  Slider,
  Sticker,
  Table,
  Tabs,
  Textarea,
  ToggleButton,
  ToggleGroup,
  type CrayonColor,
  type SliderProps,
} from "crayons.css";
import { Button as ButtonFromPath } from "crayons.css/components/button";
import "crayons.css/styles.css";

// This file is checked by tsc and intentionally never executed.
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
declare function check<_T extends true>(): void;

check<Equal<typeof ButtonFromPath, typeof Button>>();
const button = createRef<HTMLButtonElement>();
const input = createRef<HTMLInputElement>();
<Button color="purple" type="submit" ref={button} />;
<CopyButton
  text="Play"
  ref={button}
  onCopyError={(error) => check<Equal<typeof error, unknown>>()}
/>;
<CodeBlock source="Play" language="text" copyButtonProps={{ label: "Copy label" }} />;
<CodeBlock source="Play" copyButtonProps={false} />;
<Drawer.Root side="right" color="blue" />;
<Drawer.Popup className={(state) => (state.swiping ? "moving" : undefined)} />;
<AudioPlayer
  sketchIn
  title="Salut"
  src="/salut.wav"
  labels={{
    play: "Lire",
    seekValue: (position, duration) => {
      check<Equal<typeof position, number>>();
      check<Equal<typeof duration, number>>();
      return position + " sur " + duration;
    },
  }}
/>;
<AvatarBuilder
  defaultValue={{ hair: "locs", beard: "stubble", cheeks: "stars", skinTone: "sienna" }}
  onValueChange={(design) => check<Equal<typeof design, AvatarDesign>>()}
  onExportError={(error, format) => {
    check<Equal<typeof error, unknown>>();
    check<Equal<typeof format, "png" | "svg">>();
  }}
  ref={createRef<HTMLDivElement>()}
/>;
<AvatarPortrait alt="Sal" value={{ glasses: "round", hairColor: "blue" }} />;
// A complete portrait saved before the eyebrow picker is still an AvatarDesign.
declare const savedPortrait: Omit<AvatarDesign, "brows">;
const restored: AvatarDesign = savedPortrait;
<AvatarPortrait alt="Pat" value={{ ...restored, face: "chiseled", brows: "angled" }} />;
<AvatarBuilder
  defaultValue={{ hair: "sideBraid", beard: "walrus", mouth: "braces", shirt: "floral" }}
/>;
// @ts-expect-error Eyes and eyebrows are independent choices.
<AvatarBuilder value={{ brows: "wink" }} />;
// @ts-expect-error Only known haircuts have artwork.
<AvatarBuilder value={{ hair: "unlisted" }} />;
// @ts-expect-error A portrait needs an alt, even when it's decorative.
<AvatarPortrait value={{ eyes: "wink" }} />;
// @ts-expect-error Custom markup and arbitrary colors cannot enter the exported drawing.
<AvatarPortrait alt="Sam" value={{ skinTone: "#ffee55" }} />;
<Input ref={input} name="track" />;
<Textarea ref={createRef<HTMLTextAreaElement>()} rows={5} />;
<IconButton icon="help" aria-labelledby="help-heading" />;
<IconButton icon="repeat" aria-label="Repeat" />;
<Icon name="volume" color="green" />;
<Sticker name="kite" label="A windy day" />;
<Field label="Band">
  <Input />
</Field>;
<Form<{ band: string }> onFormSubmit={(data) => check<Equal<typeof data.band, string>>()} />;
<Checkbox
  sketchIn
  className={(state) => (state.checked ? "chosen" : undefined)}
  onCheckedChange={(value) => check<Equal<typeof value, boolean>>()}
/>;
<Tabs.Root sketchIn={false} />;
<Tabs.Tab value="one" className={(state) => (state.active ? "current" : undefined)} />;
// @ts-expect-error Enable the fill on Tabs.Root.
<Tabs.Tab sketchIn value="one" />;
// @ts-expect-error A duration is not a boolean.
<Checkbox sketchIn={300} />;
<ColorPicker onValueChange={(value) => check<Equal<typeof value, CrayonColor>>()} />;
<Progress sketchIn value={72} />;
<Progress sketchIn value={null} />;
<Meter sketchIn={false} value={38} />;
// @ts-expect-error The slider takes the same boolean as the other sketchable controls.
<Slider sketchIn="true" />;
<Slider
  sketchIn
  defaultValue={12}
  onValueChange={(value) => check<Equal<typeof value, number>>()}
/>;
<Slider
  sketchIn
  value={[12, 24]}
  thumbLabels={["In", "Out"]}
  onValueChange={(value) => check<Equal<typeof value, number[]>>()}
/>;
<NumberField onValueChange={(value) => check<Equal<typeof value, number | null>>()} />;
<Select.Root<number> onValueChange={(value) => check<Equal<typeof value, number | null>>()} />;
<Select.Root<number, true>
  multiple
  onValueChange={(value) => check<Equal<typeof value, number[]>>()}
/>;
<Combobox.Root<string>
  items={["Beat", "Solo"]}
  onValueChange={(value) => check<Equal<typeof value, string | null>>()}
/>;
<ToggleGroup<"fast" | "slow"> defaultValue={["slow"]}>
  <ToggleButton value="slow">Slow</ToggleButton>
</ToggleGroup>;
const choices = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const;
<SegmentedControl
  sketchIn
  options={choices}
  onValueChange={(value) => check<Equal<typeof value, "left" | "right">>()}
/>;

const range: SliderProps<number[]> = { defaultValue: [30, 60] };
<Slider {...range} />;

// @ts-expect-error Crayons use a named palette.
<Crayons color="lime">
  <Button />
</Crayons>;
// @ts-expect-error Native button color strings must not leak into this API.
<Button color="#ff686a" />;
// @ts-expect-error A button cannot receive an input ref.
<Button ref={input} />;
// @ts-expect-error Icon-only actions require a name.
<IconButton icon="play" />;
// @ts-expect-error An icon name must be in the sprite sheet.
<Icon name="not-a-real-icon" />;
// @ts-expect-error Full-color stickers use a different atlas from monochrome icons.
<Sticker name="play" />;
// @ts-expect-error Slider strings must not be coerced into numbers.
<Slider value="50" />;
// @ts-expect-error A range callback receives all thumb values.
<Slider value={[10, 20]} onValueChange={(value: number) => value} />;
// @ts-expect-error Multiple selection accepts an array.
<Select.Root<number, true> multiple value={3} />;
// @ts-expect-error Choices determine which values can be selected.
<SegmentedControl options={choices} defaultValue="nowhere" />;
// @ts-expect-error A player needs its track title for the accessible group name.
<AudioPlayer src="/music.wav" />;
// @ts-expect-error A table requires a caption.
<Table />;
// @ts-expect-error The copy action uses the same text the code block displays.
<CodeBlock source="Play" copyButtonProps={{ text: "Pause" }} />;
// @ts-expect-error A clipboard action cannot submit its enclosing form.
<CopyButton type="submit" text="Go" />;
// @ts-expect-error The opening edge must also support a physical swipe direction.
<Drawer.Root side="center" />;

<Combobox.Chips<{ id: number; name: string }>>
  {(item) => (
    <Combobox.Chip key={item.id} removeLabel={"Remove " + item.name}>
      {item.name}
    </Combobox.Chip>
  )}
</Combobox.Chips>;
// @ts-expect-error Each selected option needs an accessible remove action.
<Combobox.Chip>Untitled</Combobox.Chip>;

const instruments = [
  { id: "claps", label: "Claps", pan: -1 },
  { id: "shaker", label: "Shaker", pan: 1 },
] as const;
<CommandPalette items={instruments} onSelect={(item) => check<Equal<typeof item.pan, -1 | 1>>()} />;
<Autocomplete.Root
  items={instruments}
  itemToStringValue={(item) => item.label}
  onValueChange={(v) => check<Equal<typeof v, string>>()}
/>;
<Collapsible.Root onOpenChange={(v) => check<Equal<typeof v, boolean>>()} />;
<Sidebar.Root label="Docs" mobile="drawer" />;
<TagInput
  label="Voices"
  defaultValue={["Choir"] as const}
  onValueChange={(v) => check<Equal<typeof v, string[]>>()}
/>;
<SensitiveInput onRevealedChange={(v) => check<Equal<typeof v, boolean>>()} />;
<DatePicker label="Show" onValueChange={(v) => check<Equal<typeof v, string>>()} />;
// @ts-expect-error Every command needs a stable id.
<CommandPalette items={[{ label: "No key" }]} onSelect={() => {}} />;
// @ts-expect-error A day is a calendar string, not a timestamp.
<DatePicker label="Show" value={new Date()} />;
// @ts-expect-error A tag collection is an array of strings.
<TagInput label="Instruments" value="Cello" />;
// @ts-expect-error The displayed and copied strings must agree.
<ClipboardText text="A" copyButtonProps={{ text: "B" }} />;
// @ts-expect-error A layered popup needs a title.
<LayerDialog.Popup>Mix</LayerDialog.Popup>;
// @ts-expect-error Branches need a group label.
<Flow.Parallel />;
// @ts-expect-error An empty grid with zero columns would hide its contents.
<Grid columns={0} />;
// @ts-expect-error The navigation must be named.
<Sidebar.Root />;
