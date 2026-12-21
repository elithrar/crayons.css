import { Icon, iconNames } from "crayons.css";
import "crayons.css/styles.css";

export default function IconSheet() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
      {iconNames.map((name) => (
        <Icon key={name} name={name} label={name} size={28} />
      ))}
    </div>
  );
}
