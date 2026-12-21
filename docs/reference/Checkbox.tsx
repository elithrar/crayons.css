import { Checkbox } from "crayons.css";
import "crayons.css/styles.css";

export default function Soundcheck() {
  return (
    <Checkbox name="tuned" defaultChecked>
      Tune the kazoo
    </Checkbox>
  );
}
