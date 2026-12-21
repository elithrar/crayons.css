import { Avatar } from "crayons.css";
import "crayons.css/styles.css";

export default function Duo() {
  return (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <Avatar name="Mina Moon" size={64} />
      <Avatar name="Lou Keys" size={64} color="blue" />
    </div>
  );
}
