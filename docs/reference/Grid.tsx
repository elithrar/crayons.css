import { Card, Grid, Sticker } from "crayons.css";
import "crayons.css/styles.css";

export default function Sleeves() {
  const sleeve = { display: "grid", justifyItems: "center", gap: "0.4rem" };
  return (
    <Grid columns={3} minColumnWidth="9rem" gap="lg">
      <Card tape style={sleeve}>
        <Sticker name="sun" /> Morning
      </Card>
      <Card tape style={sleeve} color="pink">
        <Sticker name="flower" /> Noon
      </Card>
      <Card tape style={sleeve} color="purple">
        <Sticker name="planet" /> Midnight
      </Card>
    </Grid>
  );
}
