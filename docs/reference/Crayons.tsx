import { Badge, Crayons, Icon, Slider } from "crayons.css";
import "crayons.css/styles.css";

export default function Mix() {
  return (
    <Crayons color="purple">
      <div>
        <Badge>
          <Icon name="microphone" /> Vocals
        </Badge>{" "}
        <Badge color="green">Live</Badge>
        <Slider label="Level" defaultValue={70} showValue />
      </div>
    </Crayons>
  );
}
