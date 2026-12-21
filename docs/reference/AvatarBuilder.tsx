import { AvatarBuilder } from "crayons.css";
import "crayons.css/styles.css";

export default function SelfPortrait() {
  return (
    <AvatarBuilder
      defaultValue={{ hair: "curls", cheeks: "rosy", shirt: "stripes" }}
      fileName="self-portrait"
      sketchIn
    />
  );
}
