import { useState } from "react";
import { Sticker, Switch } from "crayons.css";
import "crayons.css/styles.css";

export default function Sunshine() {
  const [sunny, setSunny] = useState(true);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <Switch checked={sunny} onCheckedChange={setSunny}>
        Sunshine
      </Switch>
      <Sticker name={sunny ? "sun" : "bolt"} />
    </div>
  );
}
