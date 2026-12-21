import { Badge, Icon } from "crayons.css";
import "crayons.css/styles.css";

export default function TrackStatus() {
  return (
    <Badge>
      <Icon name="check" /> Soundchecked
    </Badge>
  );
}
