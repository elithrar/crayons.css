import { Checkbox, Fieldset } from "crayons.css";
import "crayons.css/styles.css";

export default function PackingList() {
  return (
    <Fieldset legend="Pack for the gig">
      <Checkbox name="sticks" defaultChecked>
        Drumsticks
      </Checkbox>
      <Checkbox name="snacks">Emergency pretzels</Checkbox>
    </Fieldset>
  );
}
