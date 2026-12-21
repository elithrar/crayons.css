import { useState } from "react";
import { Badge, Button, Icon, LayerCard, Text } from "crayons.css";
import "crayons.css/styles.css";

export default function Sides() {
  const [flip, setFlip] = useState(false);
  return (
    <LayerCard
      tape
      header={
        <>
          Pocket Parade <Badge>{flip ? "Side B" : "Side A"}</Badge>
        </>
      }
      footer={
        <Button variant="outline" size="sm" onClick={() => setFlip(!flip)}>
          <Icon name="repeat" /> Flip tape
        </Button>
      }
    >
      <Text>{flip ? "3. Pep Talk · 4. Chalk Dust" : "1. Felt Tips · 2. Lunch Break"}</Text>
    </LayerCard>
  );
}
