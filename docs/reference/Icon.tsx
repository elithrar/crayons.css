import { Icon, useCrayon } from "crayons.css";
import "crayons.css/styles.css";

export default function Lightning() {
  const color = useCrayon() ?? "orange";
  return <Icon name="bolt" color={color} size={56} label="High energy" />;
}
