import { useState } from "react";
import { AudioPlayer } from "crayons.css";
import "crayons.css/styles.css";

type Track = { title: string; artist: string; src: string };

export default function Player({ tracks }: { tracks: Track[] }) {
  const [index, setIndex] = useState(0);
  const track = tracks[index];
  if (!track) return null;
  return (
    <AudioPlayer
      {...track}
      sketchIn
      onPrevious={() => setIndex((index + tracks.length - 1) % tracks.length)}
      onNext={() => setIndex((index + 1) % tracks.length)}
    />
  );
}
