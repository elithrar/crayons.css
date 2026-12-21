import { useState } from "react";
import { Radio, RadioGroup } from "crayons.css";
import "crayons.css/styles.css";

export default function LeadInstrument() {
  const [lead, setLead] = useState("Banjo");
  return (
    <>
      <RadioGroup aria-label="Lead instrument" value={lead} onValueChange={setLead}>
        {["Banjo", "Kazoo", "Tuba"].map((name) => (
          <Radio key={name} value={name}>
            {name}
          </Radio>
        ))}
      </RadioGroup>
      <output>{lead} solo!</output>
    </>
  );
}
