import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Button,
  Checkbox,
  ColorPicker,
  Crayons,
  Field,
  Icon,
  Input,
  Slider,
  Sticker,
  ToggleButton,
  ToggleGroup,
  type CrayonColor,
  type StickerName,
} from "crayons.css";
import { loadArtwork, paintPostcard, type Artwork } from "./paintPostcard.js";
import "./postcard.css";

const stickers: StickerName[] = ["planet", "rainbow", "cassette", "kite", "flower", "sun"];

export default function Postcard() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [art, setArt] = useState<Artwork>();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("Wish you were here!");
  const [color, setColor] = useState<CrayonColor>("blue");
  const [sticker, setSticker] = useState<StickerName>("planet");
  const [size, setSize] = useState(206);
  const [postmark, setPostmark] = useState(true);

  useEffect(() => {
    if (!canvas.current?.getContext("2d")) {
      setError("Your browser can’t draw the postcard.");
      return;
    }
    let active = true;
    loadArtwork().then(
      (images) => {
        if (active) setArt(images);
      },
      () => {
        if (active) setError("The artwork didn’t load. Refresh to try again.");
      },
    );
    return () => {
      active = false;
    };
  }, []);

  useLayoutEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (art && ctx) paintPostcard(ctx, art, { sticker, size, message, postmark });
  }, [art, color, sticker, size, message, postmark]);

  function save() {
    setError("");
    canvas.current?.toBlob((blob) => {
      if (!blob) {
        setError("The postcard couldn’t be saved. Please try again.");
        return;
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "postcard.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    });
  }

  return (
    <Crayons color={color}>
      <div className="cr postcard" data-crayon={color}>
        <div className="postcard-preview">
          <div className="postcard-paper">
            <canvas
              ref={canvas}
              width={1200}
              height={800}
              role="img"
              aria-label={`Postcard with a ${sticker} against a ${color} sky. ${message}`}
            />
          </div>
          <Button onClick={save} disabled={!art}>
            <Icon name="download" /> Save postcard
          </Button>
          {error && <div role="alert">{error}</div>}
        </div>
        <div className="postcard-controls">
          <Field label="Message">
            <Input
              value={message}
              maxLength={36}
              onChange={(event) => setMessage(event.target.value)}
            />
          </Field>
          <div>
            <div className="cr-label">Sticker</div>
            <ToggleGroup<StickerName>
              aria-label="Sticker"
              value={[sticker]}
              onValueChange={([name]) => {
                if (name) setSticker(name);
              }}
            >
              {stickers.map((name) => (
                <ToggleButton key={name} variant="ghost" value={name} aria-label={name}>
                  <Sticker name={name} size={34} />
                </ToggleButton>
              ))}
            </ToggleGroup>
          </div>
          <Slider
            label="Sticker size"
            min={80}
            max={236}
            step={2}
            value={size}
            onValueChange={setSize}
          />
          <div>
            <div className="cr-label">Sky color</div>
            <ColorPicker aria-label="Sky color" value={color} onValueChange={setColor} />
          </div>
          <Checkbox checked={postmark} onCheckedChange={setPostmark}>
            Add a postmark
          </Checkbox>
        </div>
      </div>
    </Crayons>
  );
}
