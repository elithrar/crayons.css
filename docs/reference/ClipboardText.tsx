import { ClipboardText, Text } from "crayons.css";
import "crayons.css/styles.css";

export default function Backstage() {
  return (
    <div>
      <ClipboardText text="studio-7/side-b/take-04.wav" />
      <Text>
        Session code{" "}
        <ClipboardText inline text="BEAT-42" copyButtonProps={{ label: "Copy session code" }} />
      </Text>
    </div>
  );
}
