import { Highlight, Paper, Text } from "crayons.css";
import "crayons.css/styles.css";

export default function Memo() {
  return (
    <Paper style={{ padding: "1.5rem" }}>
      <Text>
        Remember to bring the <Highlight>tiny piano</Highlight>.
      </Text>
    </Paper>
  );
}
