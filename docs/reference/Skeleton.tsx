import { useState } from "react";
import { Button, Skeleton, Text } from "crayons.css";
import "crayons.css/styles.css";

export default function Preview() {
  const [ready, setReady] = useState(false);
  return (
    <div style={{ display: "grid", gap: "0.75rem", width: "100%" }}>
      {ready ? <Text>Paper Planes by The Felt Tips</Text> : <Skeleton style={{ width: "75%" }} />}
      <Button variant="outline" onClick={() => setReady(!ready)}>
        {ready ? "Show placeholder" : "Show title"}
      </Button>
    </div>
  );
}
