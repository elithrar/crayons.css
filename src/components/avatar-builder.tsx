"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useMemo, useState, type ComponentPropsWithRef } from "react";
import {
  choices,
  designFrom,
  initial,
  keys,
  optionLabel,
  optionsFor,
  shuffled,
  type AvatarDesign,
  type ResolvedDesign,
  type Trait,
} from "../avatar/design.js";
import { download } from "../avatar/download.js";
import { portrait } from "../avatar/portrait.js";
import { swatch, thumbnail } from "../avatar/thumbnail.js";
import { useFormControl } from "../form-context.js";
import { Scope, useCrayon } from "../scope.js";
import { cx, type Painted, type SketchProps } from "../shared.js";
import { AvatarPortrait } from "./avatar-portrait.js";
import { Button, IconButton } from "./button.js";
import { Icon } from "./icon.js";
import { Tabs } from "./tabs.js";

export type { AvatarDesign } from "../avatar/design.js";

export type AvatarBuilderProps = Painted<
  Omit<ComponentPropsWithRef<"div">, "children" | "defaultValue">
> &
  SketchProps & {
    /** Initial appearance for an uncontrolled editor. */
    defaultValue?: Partial<AvatarDesign>;
    /** Set the current appearance from React state. */
    value?: Partial<AvatarDesign>;
    /** Receives the complete set of choices, including defaults. */
    onValueChange?: (value: AvatarDesign) => void;
    /** Base name for both downloads, without an extension. Defaults to "avatar". */
    fileName?: string;
    /** Reports a browser error while generating or starting a download. */
    onExportError?: (error: unknown, format: "png" | "svg") => void;
    disabled?: boolean;
  };

const panels = {
  Face: ["face", "skinTone", "cheeks"],
  Hair: ["hair", "hairColor", "beard"],
  Features: ["eyes", "brows", "nose", "mouth"],
  Extras: ["glasses", "shirt", "background"],
} as const;

const labels = {
  face: "Face shape",
  skinTone: "Skin tone",
  cheeks: "Cheeks",
  hair: "Hairstyle",
  hairColor: "Hair color",
  beard: "Facial hair",
  eyes: "Eyes",
  brows: "Eyebrows",
  nose: "Nose",
  mouth: "Mouth",
  glasses: "Glasses",
  shirt: "Shirt",
  background: "Background",
} satisfies Record<Trait, string>;

function Options<K extends Trait>({
  trait,
  design,
  change,
  disabled,
}: {
  trait: K;
  design: ResolvedDesign;
  change: (next: ResolvedDesign) => void;
  disabled?: boolean;
}) {
  const { skinTone, hairColor } = design;
  const eyes = trait === "brows" ? design.eyes : initial.eyes;
  const options = useMemo(
    () =>
      optionsFor(trait).map((value) => {
        const sample = { ...initial, skinTone, hairColor, eyes, [trait]: value };
        const color = swatch(trait, sample);
        return {
          value,
          title: optionLabel(trait, value),
          color,
          src: color ? undefined : thumbnail(trait, sample),
        };
      }),
    [trait, skinTone, hairColor, eyes],
  );
  return (
    <div className="cr-av-trait">
      <div className="cr-av-label" aria-hidden="true">
        <span>{labels[trait]}</span>
        <span>{optionLabel(trait, design[trait])}</span>
      </div>
      <RadioGroup<ResolvedDesign[K]>
        className="cr cr-av-choices"
        data-trait={trait}
        aria-label={labels[trait]}
        value={design[trait]}
        disabled={disabled}
        onValueChange={(value) => change({ ...design, [trait]: value })}
      >
        {options.map(({ value, title, src, color }) => (
          <Radio.Root
            key={value}
            value={value}
            className="cr cr-av-option"
            aria-label={title}
            title={title}
          >
            {color ? (
              <span className="cr-av-swatch" style={{ color }} />
            ) : (
              <img draggable={false} src={src} alt="" />
            )}
            <Radio.Indicator className="cr-av-tick">
              <Icon name="check" />
            </Radio.Indicator>
          </Radio.Root>
        ))}
      </RadioGroup>
    </div>
  );
}

type History = { past: ResolvedDesign[]; present: ResolvedDesign; future: ResolvedDesign[] };

function start(present: ResolvedDesign): History {
  return { past: [], present, future: [] };
}

function Editor({
  value,
  defaultValue,
  onValueChange,
  fileName = "avatar",
  onExportError,
  color,
  className,
  disabled,
  sketchIn,
  ...props
}: AvatarBuilderProps) {
  const [history, setHistory] = useState(() => start(designFrom(value ?? defaultValue)));
  // Keep the panel in place even when a fieldset disables every tab.
  const [tab, setTab] = useState("Face");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const controlled = useMemo(() => value && designFrom(value), [value]);
  // An external replacement is a new starting point. Don't undo across profiles.
  const { past, present, future } =
    controlled && keys(choices).some((key) => controlled[key] !== history.present[key])
      ? start(controlled)
      : history;

  function commit(next: History) {
    setError("");
    setHistory(next);
    onValueChange?.({ ...next.present });
  }

  function change(next: ResolvedDesign) {
    commit({ past: [...past.slice(-29), present], present: next, future: [] });
  }

  async function save(format: "png" | "svg") {
    setError("");
    setSaving(true);
    try {
      await download(portrait(present), format, fileName);
    } catch (failure) {
      setError(`Couldn't save the ${format.toUpperCase()}. Try again or choose the other format.`);
      onExportError?.(failure, format);
    } finally {
      setSaving(false);
    }
  }

  const description = keys(labels)
    .map((key) => labels[key] + " – " + optionLabel(key, present[key]))
    .join(". ");
  const undo = past.at(-1);
  const redo = future.at(0);
  return (
    <Scope color={color}>
      <div
        role="group"
        aria-label="Avatar builder"
        {...props}
        className={cx("cr cr-avatar-builder", className)}
        data-crayon={useCrayon(color)}
        data-disabled={disabled || undefined}
      >
        <div className="cr-av-studio">
          <div className="cr-av-drawing">
            <AvatarPortrait
              className="cr-av-preview"
              value={present}
              alt="Avatar preview"
              aria-description={description}
            />
            <div className="cr-av-actions">
              <IconButton
                icon="undo"
                aria-label="Undo"
                title="Undo"
                disabled={disabled || !undo}
                onClick={() =>
                  undo &&
                  commit({ past: past.slice(0, -1), present: undo, future: [present, ...future] })
                }
              />
              <Button disabled={disabled} onClick={() => change(shuffled())}>
                <Icon name="shuffle" /> Shuffle
              </Button>
              <IconButton
                icon="redo"
                aria-label="Redo"
                title="Redo"
                disabled={disabled || !redo}
                onClick={() =>
                  redo &&
                  commit({ past: [...past, present], present: redo, future: future.slice(1) })
                }
              />
            </div>
            <div className="cr-av-downloads">
              {(["png", "svg"] as const).map((format) => (
                <Button
                  key={format}
                  size="sm"
                  variant="outline"
                  aria-label={`Download ${format.toUpperCase()}`}
                  disabled={disabled || saving}
                  onClick={() => void save(format)}
                >
                  <Icon name="download" /> {format.toUpperCase()}
                </Button>
              ))}
            </div>
            {error && (
              <div role="alert" className="cr-av-error">
                {error}
              </div>
            )}
          </div>
          <Tabs.Root
            value={tab}
            onValueChange={(next) => {
              if (typeof next === "string") setTab(next);
            }}
            sketchIn={sketchIn}
          >
            <Tabs.List aria-label="Avatar options">
              {keys(panels).map((panel) => (
                <Tabs.Tab key={panel} value={panel} disabled={disabled}>
                  {panel}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {keys(panels).map((panel) => (
              <Tabs.Panel key={panel} value={panel}>
                {panels[panel].map((trait) => (
                  <Options
                    key={trait}
                    trait={trait}
                    design={present}
                    change={change}
                    disabled={disabled}
                  />
                ))}
              </Tabs.Panel>
            ))}
          </Tabs.Root>
        </div>
      </div>
    </Scope>
  );
}

export function AvatarBuilder(props: AvatarBuilderProps) {
  const control = useFormControl(props.disabled);
  return <Editor {...props} key={control.revision} disabled={control.disabled} />;
}
