import { AudioPlayer, type CrayonColor } from "crayons.css";
import { recordingURL, tunes } from "./radio.js";

export default function RadioPlayer({
  index,
  change,
  title,
  color,
}: {
  index: number;
  change: (index: number) => void;
  title?: string;
  color?: CrayonColor;
}) {
  return (
    <AudioPlayer
      sketchIn
      title={title?.trim() || tunes[index]!.title}
      artist="Crayons Radio"
      src={recordingURL(index)}
      color={color}
      onPrevious={() => change((index + tunes.length - 1) % tunes.length)}
      onNext={() => change((index + 1) % tunes.length)}
    />
  );
}
