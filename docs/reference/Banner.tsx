import { useState } from "react";
import { Banner, Button } from "crayons.css";
import "crayons.css/styles.css";

export default function Recording() {
  const [visible, setVisible] = useState(true);
  const [saved, setSaved] = useState(false);
  if (!visible) return <Button onClick={() => setVisible(true)}>Show notice</Button>;
  return (
    <Banner
      title={saved ? "Take 3 saved" : "Keep this take?"}
      tone={saved ? "success" : "warning"}
      onDismiss={() => setVisible(false)}
      action={
        !saved && (
          <Button size="sm" variant="outline" onClick={() => setSaved(true)}>
            Save
          </Button>
        )
      }
    >
      {saved ? "It’s in your set list." : "There’s a good bit at the end."}
    </Banner>
  );
}
