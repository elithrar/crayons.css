import { AudioPlayer } from "crayons.css";
import "crayons.css/styles.css";

export default function CrayonsRadio() {
  // Replace the demo URL with your own audio file.
  return <AudioPlayer sketchIn src="/radio/0.wav" title="Pocket Parade" artist="Crayons Radio" />;
}
