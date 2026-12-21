import { useState } from "react";
import {
  Button,
  ColorPicker,
  CopyButton,
  Dialog,
  Icon,
  Slider,
  Sticker,
  Toolbar,
  iconNames,
  stickerNames,
  type CrayonColor,
  type IconName,
  type StickerName,
} from "crayons.css";
import "crayons.css/styles.css";

type Drawing = { kind: "icon"; name: IconName } | { kind: "sticker"; name: StickerName };

const sheets = [
  { label: "Stickers", items: stickerNames.map<Drawing>((name) => ({ kind: "sticker", name })) },
  { label: "Icons", items: iconNames.map<Drawing>((name) => ({ kind: "icon", name })) },
];

function Editor({ drawing }: { drawing: Drawing }) {
  const [size, setSize] = useState(drawing.kind === "icon" ? 40 : 80);
  const [color, setColor] = useState<CrayonColor>("blue");
  const source =
    drawing.kind === "icon"
      ? `<Icon name="${drawing.name}" color="${color}" size={${size}} />`
      : `<Sticker name="${drawing.name}" size={${size}} />`;

  return (
    <Dialog.Popup className="drawing-editor" color={drawing.kind === "icon" ? color : "yellow"}>
      <Dialog.Title>
        {drawing.name} {drawing.kind}
      </Dialog.Title>
      <div className="drawing-preview">
        {drawing.kind === "icon" ? (
          <Icon name={drawing.name} size={size} color={color} />
        ) : (
          <Sticker name={drawing.name} size={size} />
        )}
      </div>
      <Slider
        label="Size in pixels"
        min={16}
        max={128}
        step={4}
        value={size}
        showValue
        onValueChange={setSize}
      />
      {drawing.kind === "icon" && (
        <ColorPicker aria-label="Icon color" value={color} onValueChange={setColor} />
      )}
      <code className="drawing-code">{source}</code>
      <Dialog.Actions>
        <Dialog.Close render={<Button size="sm" variant="outline" />}>Close</Dialog.Close>
        <CopyButton text={source} label="Copy JSX" size="sm" />
      </Dialog.Actions>
    </Dialog.Popup>
  );
}

export default function Artwork() {
  return (
    <Dialog.Root<Drawing>>
      {({ payload }) => (
        <>
          {sheets.map(({ label, items }) => (
            <section key={label} className="drawing-sheet">
              <h2>{label}</h2>
              <Toolbar.Root aria-label={label} className="drawings">
                {items.map((drawing) => (
                  <Dialog.Trigger
                    key={drawing.name}
                    payload={drawing}
                    aria-label={`${drawing.name} ${drawing.kind}`}
                    render={<Toolbar.Button />}
                  >
                    {drawing.kind === "icon" ? (
                      <Icon name={drawing.name} size={34} />
                    ) : (
                      <Sticker name={drawing.name} size={54} />
                    )}
                    <span>{drawing.name}</span>
                  </Dialog.Trigger>
                ))}
              </Toolbar.Root>
            </section>
          ))}
          {payload && <Editor key={payload.kind + payload.name} drawing={payload} />}
        </>
      )}
    </Dialog.Root>
  );
}
