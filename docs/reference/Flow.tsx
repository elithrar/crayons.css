import { Flow } from "crayons.css";
import "crayons.css/styles.css";

export default function Session() {
  return (
    <Flow.Root aria-label="Recording session">
      <Flow.Node icon="play">Count in</Flow.Node>
      <Flow.Parallel label="Record together">
        <Flow.Root aria-label="Vocals" color="pink">
          <Flow.Node icon="microphone">Sing</Flow.Node>
          <Flow.Node>Harmonize</Flow.Node>
        </Flow.Root>
        <Flow.Root aria-label="Percussion" color="blue">
          <Flow.Node icon="bolt">Clap</Flow.Node>
          <Flow.Node>Stomp</Flow.Node>
        </Flow.Root>
      </Flow.Parallel>
      <Flow.Node icon="wave">Mix down</Flow.Node>
    </Flow.Root>
  );
}
