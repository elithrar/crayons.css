import { useState } from "react";
import {
  Badge,
  Button,
  Callout,
  Icon,
  Meter,
  Progress,
  Skeleton,
  Slider,
  Spinner,
  Toast,
} from "crayons.css";
import "crayons.css/styles.css";

function ToastButton() {
  const { add, close } = Toast.useToastManager();
  const [muted, setMuted] = useState(false);
  return (
    <Button
      onClick={() => {
        const previous = muted;
        setMuted(!previous);
        add({
          id: "backing-track",
          title: previous ? "Unmuted" : "Muted",
          description: "Backing track",
          actionProps: {
            children: "Undo",
            onClick: () => {
              setMuted(previous);
              close("backing-track");
            },
          },
        });
      }}
    >
      <Icon name={muted ? "mute" : "volume"} /> {muted ? "Unmute" : "Mute"} track
    </Button>
  );
}

export default function Feedback() {
  const [amount, setAmount] = useState(62);
  return (
    <>
      <section>
        <h2>Progress</h2>
        <Progress sketchIn showValue color="green" value={amount} label="Upload" />
        <Progress color="purple" value={null} label="Looking for files" />
        <Slider sketchIn label="Try a different value" value={amount} onValueChange={setAmount} />
      </section>
      <section>
        <h2>Meter</h2>
        <Meter sketchIn showValue label="Input level" value={amount} color="blue" />
      </section>
      <section>
        <h2>Badges</h2>
        <div className="example-row">
          <Badge>New</Badge>
          <Badge color="green">
            <Icon name="check" /> Ready
          </Badge>
          <Badge color="red">Live</Badge>
        </div>
      </section>
      <section>
        <h2>Callouts</h2>
        <Callout tone="success" title="All done">
          Your mix is ready to play.
        </Callout>
        <Callout tone="warning">Check the output level.</Callout>
      </section>
      <section>
        <h2>Toast</h2>
        <Toast.Provider>
          <ToastButton />
        </Toast.Provider>
      </section>
      <section>
        <h2>Loading</h2>
        <Spinner label="Opening the tape box" />
        <Skeleton color="graphite" />
        <Skeleton color="graphite" style={{ width: "68%" }} />
      </section>
    </>
  );
}
