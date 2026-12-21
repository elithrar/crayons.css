import { Card, Heading, Sticker, Text } from "crayons.css";
import "crayons.css/styles.css";

export default function SetList() {
  return (
    <Card tape>
      <Heading level={2}>
        <Sticker name="note" size={32} /> Set list
      </Heading>
      <Text>One song. Three encores.</Text>
    </Card>
  );
}
