import { Highlight, Text, useCrayon } from "crayons.css";
import "crayons.css/styles.css";

export default function CurrentInk() {
  const color = useCrayon() ?? "yellow";
  return (
    <Text>
      You’re drawing in <Highlight color={color}>{color}</Highlight>.
    </Text>
  );
}
