import { Highlight, Text } from "crayons.css";
import "crayons.css/styles.css";

export default function Reminder() {
  return (
    <Text>
      Band practice starts <Highlight>after lunch</Highlight>.
    </Text>
  );
}
