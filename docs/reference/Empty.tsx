import { useState } from "react";
import { Button, Empty, Text } from "crayons.css";
import "crayons.css/styles.css";

export default function Favorites() {
  const [saved, setSaved] = useState(false);
  if (saved) {
    return (
      <div>
        <Text>★ Pocket Parade</Text>
        <Button variant="outline" onClick={() => setSaved(false)}>
          Remove favorite
        </Button>
      </div>
    );
  }
  return (
    <Empty
      title="No favorites yet"
      sticker="heart"
      action={<Button onClick={() => setSaved(true)}>Save Pocket Parade</Button>}
    >
      Give a song a heart and it’ll turn up here.
    </Empty>
  );
}
